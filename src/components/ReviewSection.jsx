import { useEffect, useState } from "react";
import API from "../services/api";


function ReviewSection({ productId }) {


    const [reviews, setReviews] = useState([]);

    const [rating, setRating] = useState(5);

    const [comment, setComment] = useState("");





    useEffect(() => {

        loadReviews();

    }, [productId]);







    const loadReviews = async () => {

        try {

            const response = await API.get(
                `/api/reviews/${productId}`
            );


            setReviews(response.data);


        } catch(error) {

            console.log(
                "Load Review Error:",
                error.response?.data
            );

        }

    };








    const submitReview = async () => {


        const token = localStorage.getItem("token");


        const user = JSON.parse(
            localStorage.getItem("user") || "null"
        );



        if(!token){

            alert("Please login first");

            return;

        }



        if(!user){

            alert("User not found. Please login again.");

            return;

        }



        if(comment.trim() === ""){

            alert("Please write a review");

            return;

        }






        try {


            await API.post(

                "/api/reviews",

                {

                    user_id: user.id,

                    product_id: productId,

                    rating: Number(rating),

                    comment: comment.trim()

                }

            );



            alert("⭐ Review Added Successfully");



            setComment("");

            setRating(5);



            loadReviews();



        } catch(error) {


            console.log(
                "Review Submit Error:",
                error.response?.data
            );



            alert(

                error.response?.data?.message ||

                "Review Failed"

            );


        }


    };







    return (

        <div className="mt-3">


            <h5>
                ⭐ Reviews
            </h5>





            <select

                className="form-select mb-2"

                value={rating}

                onChange={(e)=>setRating(e.target.value)}

            >

                <option value="5">
                    ⭐⭐⭐⭐⭐ (5)
                </option>

                <option value="4">
                    ⭐⭐⭐⭐ (4)
                </option>

                <option value="3">
                    ⭐⭐⭐ (3)
                </option>

                <option value="2">
                    ⭐⭐ (2)
                </option>

                <option value="1">
                    ⭐ (1)
                </option>


            </select>






            <textarea

                className="form-control mb-2"

                rows="3"

                placeholder="Write your review..."

                value={comment}

                onChange={(e)=>setComment(e.target.value)}

            />






            <button

                className="btn btn-danger w-100 mb-3"

                onClick={submitReview}

            >

                Submit Review

            </button>







            {

                reviews.length === 0 ?


                (

                    <p className="text-muted">

                        No reviews yet.

                    </p>

                )


                :


                (

                    reviews.map((review)=>(


                        <div

                            key={review.id}

                            className="border rounded p-2 mb-2"

                        >


                            <strong>

                                ⭐ {review.rating}/5

                            </strong>



                            <p className="mb-0">

                                {review.comment}

                            </p>



                        </div>


                    ))

                )


            }





        </div>

    );

}



export default ReviewSection;