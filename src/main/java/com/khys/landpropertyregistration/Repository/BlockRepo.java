package com.khys.landpropertyregistration.Repository;

import com.khys.landpropertyregistration.Model.Block;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BlockRepo extends JpaRepository<Block,Long> {
    Block findTopByPropertyLandNumberOrderByIdDesc(String landNumber);
    List<Block> findTop4ByPropertyLandNumberOrderByIdDesc(String landNumber);

    Block findTopByOrderByIdDesc();
}
