import { useState } from "react";
import api from '../Services/api';
import style from '../style/Addproduct.module.css';
import AdminNavBar from "./AdminNavBar";

function AddProduct(){
    const[title, setTitle] = useState('');
    const[description,setDescription] = useState('');
    const[price,setPrice] = useState('');
    const[images, setImages] = useState([]); // we store multipe images
    const[error,setError] = useState(null);
    const[previews,setPreviews] = useState([]);

    const addproduct = async(e) => {
        e.preventDefault();
        setError("");   
    if(!title?.trim() || !description?.trim() || !price?.trim() || images?.length===0 ){
        setError("All Fields Are Required");
        return;
        }
        try{
            const formData = new FormData();
            formData.append("title", title);
            formData.append("description" , description);
            formData.append("price", price);
           images.forEach(image => formData.append("images", image));
            const res = await api.post('/addproduct', formData);
            if(res.status === 200){
                alert("Product added successfully");
                setTitle('');
                setDescription("");
                setPrice("");
                setImages([]);
            previews.forEach(url => URL.revokeObjectURL(url));
                setPreviews([]);
            }

        }
        catch(err){
            console.log(err);
        }
    }
    
    const handleimagetype = (e) =>{
        setError("");
        const files = Array.from(e.target.files); //covert the array like object into real array;
        const allowedTypes = ['image/png' , 'image/jpeg'];
        if(files.length + previews.length > 6){
            setError("Maximum six images are allowed to upload");
            return;
        }
        const validFiles = [];
        const previewUrls = [];
        files.forEach(file => {
            if(allowedTypes.includes(file.type)){
                validFiles.push(file);
                previewUrls.push(URL.createObjectURL(file));
            }
            else{
                setError("only jpg,jpeg and png types are allowed");
            }
        });
        if(validFiles.length > 0){
            setImages(prev => [...prev, ...validFiles ]);
            setPreviews(prev => [...prev, ...previewUrls]);
        }
    } 
    const removeImage = (index) => {
        URL.revokeObjectURL(previews[index]); //clean from browser memory also it prevent memory leaks.
        setImages(prev => (prev.filter((_,i) => i !== index)));
        setPreviews(prev => (prev.filter((_,i) => i !== index )));
    }
    const setAsMain = (index) => {
        if(index === 0) return;
        const newImages = [...images];
        const newPreviews = [...previews];
        [newImages[0], newImages[index]] = [newImages[index], newImages[0]];
        [newPreviews[0], newPreviews[index]] = [newPreviews[index], newPreviews[0]];
        setImages(newImages);
        setPreviews(newPreviews);
    }
    return(
        <div>
            <AdminNavBar />
            <form onSubmit={addproduct} className={style.alliteam}>
            <input 
              type="text"
              value={title}
              placeholder="Product Name"
              onChange={(e) => setTitle(e.target.value)} />
             <textarea
              type="text"
              value={description}
              cols={20}
              rows={10}
              placeholder="Description"
              onChange={(e) => setDescription(e.target.value)} />
             <input
              type="text"
              value={price}
              placeholder="price"
              onChange={(e) => setPrice(e.target.value)} />

             {previews.length > 0 && 
              <div className={style.containerPreview}>
                <img
                    src={previews[0]}
                    alt="Main Preview"
                    className={style.mainPreview} />
                <div className={style.sidepreviewContainer}>
                {previews.slice(1).map((url,index) => (
                <div className={style.thumbnailWrapper} key={index}>
                    <img
                        src={url}
                        alt={`preview${index}`}
                        className={style.thumbnail}
                        onClick={() => setAsMain(index+1)} />
                    <span  className={style.deleteButton} onClick={() => removeImage(index+1)}>x</span>
                    </div>
                ))}
                </div>
             </div>
             }
             <input
              type="file"
              placeholder="Upload Image"
              onChange= {handleimagetype} multiple/>

              {error && <p style={{color:'red', textAlign:'center'}}>{error}</p>}
              <button type="submit" >Add Product</button>
              </form>
        </div>
    )
}
export default AddProduct;

// “Hey browser, please create a temporary local URL for this file so I can preview it.”