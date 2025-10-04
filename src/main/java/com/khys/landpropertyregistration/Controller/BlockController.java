package com.khys.landpropertyregistration.Controller;


import com.khys.landpropertyregistration.Model.Block;
import com.khys.landpropertyregistration.Model.Property;
import com.khys.landpropertyregistration.Service.BlockService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/properties")
@CrossOrigin(origins = "http://localhost:5173")
public class BlockController {

    @Autowired
    BlockService service;



    @PostMapping("/add")
    public Block addOrTransfer(@RequestBody Property property){
        return service.addOrTransferProperty(property);
    }

    @GetMapping("/search")
    public ResponseEntity<Property> searchOwner(@RequestParam String landNumber){
        return service.getOwner(landNumber);
    }

    @GetMapping("/searchEC")
    public ResponseEntity<List<Property>> searchEC(@RequestParam String landNumber){
        return service.getECcertificate(landNumber);
    }





}
