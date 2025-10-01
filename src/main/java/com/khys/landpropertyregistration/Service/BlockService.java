package com.khys.landpropertyregistration.Service;

import com.khys.landpropertyregistration.Model.Block;
import com.khys.landpropertyregistration.Model.Property;
import com.khys.landpropertyregistration.Repository.BlockRepo;
import com.khys.landpropertyregistration.Repository.PropertyRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class BlockService {

    @Autowired
    private PropertyRepo propertyRepo;

    @Autowired
    private BlockRepo blockRepo;



    private final int difficulty = 2;

    public Block addOrTransferProperty(Property property){

        Property oldProperty = propertyRepo.findTopByLandNumberOrderByIdDesc(property.getLandNumber());

        String previousHash = "0";

        String data;
        if(oldProperty != null){
            Block lastBlock = blockRepo.findTopByPropertyLandNumberOrderByIdDesc(oldProperty.getLandNumber());

            if(lastBlock != null){
                previousHash = lastBlock.getHash();
            }
            data = "Transferred property " + property.getLandNumber()
                    + " from " + oldProperty.getOwnerName()
                    + " to " + property.getOwnerName();
        }
        else{
            Block lastBlock = blockRepo.findTopByOrderByIdDesc();

            if(lastBlock != null){
                previousHash = lastBlock.getHash();
            }
            data = "New property registered: " + property.getLandNumber()
                    + " owned by " + property.getOwnerName();

        }

        propertyRepo.save(property);

        Block newBlock = new Block(previousHash, data, property);
        newBlock.mineBlock(difficulty);
        return blockRepo.save(newBlock);


    }

    public ResponseEntity<Property> getOwner(String landNumber){
        Block lastBlock = blockRepo.findTopByPropertyLandNumberOrderByIdDesc(landNumber);

        if(lastBlock != null){
            return ResponseEntity.ok(lastBlock.getProperty());
        }
        else{
            return ResponseEntity.notFound().build();
        }

    }

    public ResponseEntity<List<Property>> getECcertificate(String landnumber){
        List<Block> blocks = blockRepo.findTop4ByPropertyLandNumberOrderByIdDesc(landnumber);

        if(blocks.size() == 0){
            return ResponseEntity.notFound().build();
        }

        List<Property> props = new ArrayList<>();

        for(Block it:blocks){
            props.add(it.getProperty());
        }

        return ResponseEntity.ok(props);
    }
}
