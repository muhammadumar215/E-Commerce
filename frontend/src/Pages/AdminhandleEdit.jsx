import { useEffect, useState } from "react";
import api from '../Services/api';
import style from '../style/EditProduct.module.css';
import AdminNavBar from "./AdminNavBar";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

function HandleEditProduct(){
    const[title, setTitle] = useState('');
    const[description,setDescription] = useState('');
    const[price,setPrice] = useState('');
    const[images, setImages] = useState([]);
    const[confirmation,setConfirmation] = useState("");
    const[error,setError] = useState("");
    const {id} = useParams(); 
    const navigate = useNavigate();
    useEffect( () => {
        getProduct();
    },[])

      const getProduct = async () => {
        try{
            const res = await api.get(`/getoneproduct/${id}`);
            if(res.status===201){
                setTitle(res.data.title);
                setDescription(res.data.description);
                setPrice(res.data.price);
                const oldImages = res.data.images.map(img => ({
                    type:"old",
                    value:img,
                    preview:`http://localhost:5000/uploads/${img}`
                }));
                setImages(oldImages);
            }
        }
        catch(err){
            console.log("Error fetching product:", err.response?.data || err);
        }
    }
      

    const editproduct = async(e) => {
        e.preventDefault();
        try{
            setConfirmation(false);
            const formData = new FormData();

            const oldImages = images.filter(img => img.type === "old").map(img => img.value);
            formData.append("oldImages", JSON.stringify(oldImages));
            formData.append("title", title);
            formData.append("description" , description);
            formData.append("price", price);
            //Append only new images as a files.
            images.filter(img => img.type==="new").forEach(img => formData.append("images", img.value));
           
            const res = await api.put(`/editproduct/${id}`, formData);
            if(res.status===200){
                navigate('/admin-edit-product');
            }
        }
        catch(err){
           console.log("Error fetching product:", err.response?.data || err);
        }
    }

    const handleimagetype = (e) =>{
        const files = Array.from(e.target.files); //convert the array like object into real array;
        const allowedTypes = ['image/png' , 'image/jpeg'];
        const newImages = [];
        files.forEach(file => {
            if(allowedTypes.includes(file.type)){
                newImages.push({
                    type:"new",
                    value:file,
                    preview:URL.createObjectURL(file)
                });
            }
            else{
                setError("only jpg,jpeg and png types are allowed");
            }
        });
        if(newImages.length > 0){
            setImages(prev => [...prev, ...newImages]);
        }
    } 
    const removeImage = (index) => {
        // prevent leakage from memory, clear browser memory
        if(images[index].type === "new"){
            URL.revokeObjectURL(images[index].preview);
        }
        
        setImages(prev => (prev.filter((_,i) => i!==index)));
        
    }

    const handleEdit = (e) => {
        e.preventDefault();
        setConfirmation(true)
    }
    const setAsMain = (index) => {
        if(index===0) return;
        const updated = [...images]; // create a copy of the arry;
        const [clicked] = updated.splice(index, 1); // splice modify the original array and return the removed item as and array.
        updated.unshift(clicked); // unshift put element at the start of the array;
        setImages(updated);
    }
    
    return(
        <div>
            <AdminNavBar />
            <form onSubmit={handleEdit} className={style.alliteam}>
            <label>Name</label>
            <input 
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)} />
            <label>Description </label>
             <textarea
              type="text"
              value={description}
              cols={20}
              rows={10}
              onChange={(e) => setDescription(e.target.value)} />
             <label>Price</label>
             <input
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)} />
              <label>Image</label>

            {images.length > 0 && 
              <div className={style.containerPreview}>
                <img
                    src={images[0].preview}
                    alt="Main Preview"
                    onClick={() => setAsMain(0)}
                    className={style.mainPreview} />

                <div className={style.sidepreviewContainer}>
                {images.slice(1).map((img,index) => (
                <div className={style.thumbnailWrapper} key={index}>
                    <img
                        src={img.preview}
                        alt={`preview${index}`}
                        onClick={() => setAsMain(index+1)}
                        className={style.thumbnail} />
                    <span  className={style.deleteButton} onClick={() => removeImage(index+1)}>x</span>
                    </div>
                ))}
                </div>
             </div>
             }


             <input
              type="file"
              onChange={handleimagetype} multiple/>

              <button type="submit" >Edit Product</button>
              {confirmation && (
                    <div className={style.overlay}>
                        <div className={style.box}>
                            <h5>Edit Product?</h5>
                            <h5>Are you sure you edit this product?</h5>
                            <div className={style.buttonDisplay}>
                            <button onClick={() => setConfirmation(false)} className={style.CancellButton}>Cancell</button>
                            <button onClick={editproduct} className={style.EditButton}>Edit</button>
                            </div>
                        </div>
                        </div>)}
              </form>
        </div>
    )
}
export default HandleEditProduct;

//splice always returns an array of removed items, even if you remove just one item.