import React from 'react';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const CoffeeCard = ({ coffee, coffees, setCoffees }) => {
    const { _id, name, price, quantity, photoURL } = coffee;

    const handleDelete = (_id) => {
        console.log(_id);

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            console.log(result.isConfirmed);
            if (result.isConfirmed) {


                //delete an item from db
                fetch(`http://localhost:3000/coffees/${coffee._id}`, {
                    method: 'DELETE',
                    headers: {
                        "content-type": "application/json"
                    },
                    body: JSON.stringify(coffee)
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log('coffee item deleted', data);
                        if (data.deletedCount) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your Coffee has been deleted.",
                                icon: "success"
                            });

                            //remove the coffee form state
                            const remainingCoffees = coffees.filter(cof => cof._id !== _id);
                            setCoffees(remainingCoffees);  
                        }
                    })


            }
        });
    }
    return (
        <div>
            <div className="card card-side bg-base-100 shadow-sm">
                <figure>
                    <img
                        src={photoURL}
                        alt="Coffee" />
                </figure>
                <div className="flex justify-around items-center w-full">
                    <div className='w-full'>
                        <h2 className="">{name}</h2>
                        <p>Price: {price}</p>
                        <p>Quantity: {quantity}</p>
                    </div>
                    <div className='justify-between mr-10'>
                        <div className="join join-vertical space-y-3">
                          <Link to={`/coffeeDetails/${_id}`}>
                              <button className="btn join-item">view</button>
                          </Link>
                        <Link to={`/updatedCoffee/${coffee._id}`}>
                          <button className="btn join-item"> edit</button>
                        </Link>
                            <button onClick={() => handleDelete(_id)} className="btn join-item">X</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoffeeCard;