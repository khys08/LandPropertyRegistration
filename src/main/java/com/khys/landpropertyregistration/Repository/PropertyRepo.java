package com.khys.landpropertyregistration.Repository;

import com.khys.landpropertyregistration.Model.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PropertyRepo extends JpaRepository<Property,Long>{
    Property findByLandNumber(String landnumber);

    Property findTopByLandNumberOrderByIdDesc(String landNumber);
}
