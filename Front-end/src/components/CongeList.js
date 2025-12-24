import React, { useEffect, useState } from "react";

const CongeList = () => {
    const [conge, setConge] = useState([]);

    useEffect(() => {
        getConge();
    }, []);

    const getConge = async () => {
        try {
            let result = await fetch("http://localhost:5000/Conge");
            result = await result.json();
            setConge(result);
        } catch (error) {
            console.error("Error fetching conge:", error);
        }
    };

    

    return (
        <div className="List">
            <h3>List des demandes </h3>
            <div class="row">
				<div class="col-md-12">
					<div class="table-wrap">
						<table class="table table-responsive-xl">
						  <thead>
						    <tr>
						    	
						    	<th>Num</th>
								<th>Email</th>
								<th>Date</th>
								<th>Duree</th>
								<th>Operation</th>
						  
						    </tr>
						  </thead>
						  <tbody>
							{conge.map((item, index) => (
								<tr key={item._id}>
									<th>{index + 1}</th>
									<th>{item.Mail}</th>
									<th>{item.date}</th>
									<th>{item.Duree}</th>
									<th><button >Confirmee</button> <button >Refusee</button></th>
								</tr>
								))}
						  </tbody>
						</table>
					</div>
				</div>
			</div>
        </div>
    );
};

export default CongeList;
