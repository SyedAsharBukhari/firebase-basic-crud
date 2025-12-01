import React, { useEffect, useState } from "react";
import { get, push, ref, remove, set, update } from "firebase/database";
import db from "./config/firebase";
import firebase from "firebase/compat/app";
import Editproduct from "./components/Editproduct"
// import db from "./config/firebase";
// import db, { storage } from "./config/firebase";
// import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, Timestamp } from "firebase/firestore";
// import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";



const Product = () => {
  const [getdata, setgetdata] = useState([]);
  const [editproducts, seteditproduct] = useState(null)
  const [data, setData] = useState({
    name: "",
    price: "",
    // created: Timestamp.now(), //is se date aati h
    // image: null,
  });



//  ========================================== ya sara firestore database ki kahani h ================================ 
//   const handleChangeValues = (e) => {
//     setData({ ...data, [e.target.name]: e.target.value });
//   };


//   const handleImage = async (e) => {
//     const file = e.target.files[0];
    
// try {
//       // pehly humain jo h firebase me storage create krni padhti hus k bd jo h hum config file me storage ko initialize krty hain phr yahn ref se hum us storage k reference lety hain and phr jo h us me storage or folder pass krty hain k is folder k ander save ho reh
//     const imageref = ref(storage, `images/${file.name}`)

//     // uploadBytesResumable ya jo h upload krne k liya ek or method hota h is me hum reference or original file pori pass krty hain
//     await uploadBytesResumable(imageref, file);

//     // ab humne image ko firebase me upload krdi h us k bd wo upload hone h bd humain link deta h us link ko hum kese access krty hain us k liya ya krty hain 
//     const url = await getDownloadURL(imageref);
//     console.log("url", url);

// } catch (error) {
//   console.log("error======", error)
// }
//   };



//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     //is me ho kya rha h k bhaee me jo h nah ya collection k reference le rha hun db me meri is name se collection bna gi
//     const ref = collection(db, "products");

//     try {
//       await addDoc(ref, data);
      
//     } catch (error) {
//           console.log("Final Product Data ===>", error);

//     }

//     // console.log("Final Product Data ===>", data);
//   };
////  ======================================firestore database==============================================




//----------------------------------------------------------------------------------------------------------------------------------------






// ================================================firebaserealtime databse================================
  const handleChangeValues = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };


const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const reference = ref(db, "products");

    // THIS CREATES UNIQUE ID EVERY TIME
    const newRef = push(reference);

    await set(newRef, data);

    console.log("Product saved!");
  } catch (error) {
    console.log("Final Product Data ===>", error);
  }
};




// ======================fetch====================
const fetchdata = async () =>{
  try {
    const reference = ref(db, "products");
    const getdatas = await get(reference);
    const snapshot = getdatas.val();
    const userarray = Object.keys(snapshot).map((key)=> ( {id: key, ...snapshot[key]}))
    console.log("userarray=======",userarray)
    setgetdata(userarray)
  } catch (error) {
    console.log(error);
  }
}
useEffect(()=>{
fetchdata();
},[])
// ======================fetch====================







// ======================edit====================
const handleEdit = (user) => {
  console.log("ASFSADF",user)
seteditproduct(user)

}
console.log( "editproducts===",editproducts)

const handleCloseedit = () => {
  seteditproduct(null);
}

const handleUpdateUser = async (updated) => {
  const {name, id, price} = updated;

  const reference = ref(db,   `products/${id}`)
 await update(reference,{
    name: name,
    price: price
  })
fetchdata();
  seteditproduct(null);

}

// ======================edit====================






// ======================delete====================
const handleDelete = (id) => {
const reference = ref(db, `products/${id}`)
remove(reference);
fetchdata();
}
// ======================delete====================


// ================================================firebaserealtime databse================================





  return (
    <>
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "350px",
          padding: "20px",
          borderRadius: "12px",
          background: "white",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "15px" }}>
          Create Product
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Enter product name"
          onChange={handleChangeValues}
          style={inputStyle}
        />

        <input
          type="number"
          name="price"
          placeholder="Enter price"
          onChange={handleChangeValues}
          style={inputStyle}
        />

        {/* <input
          type="file"
          name="image"
          onChange={handleImage}
          style={{ ...inputStyle, padding: "8px" }}
        /> */}

        <button type="submit" style={btnStyle}>
          Submit
        </button>
      </form>
   
    </div>
<h2>Get Data</h2>
{
  getdata?.map((items, index) => (
    <div key={index} style={{ marginBottom: "10px" }}>
      <h3>{items.name}</h3>
      <button onClick={() => handleEdit(items)}>Edit</button>
      <button onClick={() => handleDelete(items.id)}>Delete</button>
    </div>
  ))
}


{editproducts && 
<Editproduct products={editproducts} onclose={handleCloseedit} onUpdate={handleUpdateUser}/>
}

</>  
);
};

// Styles
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  border: "1px solid #ccc",
  borderRadius: "6px",
  fontSize: "14px",
};

const btnStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  background: "orange",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "16px",
};

export default Product;
