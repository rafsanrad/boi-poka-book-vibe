import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDb } from "../../Utility/addToDb";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookId);
  // console.log(singleBook)
  const { bookName, image } = singleBook;

  const handleMarkAsRead = (id) => {
    MySwal.fire({
      title: <p>Hello World</p>,
      didOpen: () => {
        // `MySwal` is a subclass of `Swal` with all the same instance & static methods
        MySwal.showLoading();
      },
    }).then(() => {
      return MySwal.fire(<p>Shorthand works too</p>);
    });

    
    addToStoredDb(id);
  };
  return (
    <div className="border-2 w-2/3 mx-auto">
      <img className="w-48" src={image} alt="" />
      <h3>{bookName}</h3>
      <button
        onClick={() => handleMarkAsRead(id)}
        className="btn btn-accent mr-2"
      >
        Mark as Read
      </button>
      <button className="btn btn-info mr-2">Add to WishList</button>
    </div>
  );
};

export default BookDetails;
