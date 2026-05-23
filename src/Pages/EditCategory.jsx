import React, { useEffect, useState } from 'react'
import Header from '../Common/Header'
import Aside from '../Common/Aside'
import api from '../Utils/AxiosConfig';
import { useLocation, useNavigate } from 'react-router-dom';

function EditCategory() {
    return (
        <div className='wrapper'>
            <Header />
            <Aside />
            <EditCategoryForm />
        </div>
    )
}

function EditCategoryForm() {


    let [category, setCategory] = useState({
        id: "",
        category_name: "",
        category_description: "",
        category_image: null
    });


    let [existingImage, setExistingImage] = useState("");

    let navigate = useNavigate();
    let location = useLocation();

    useEffect(() => {
        let category = location.state;
        if (category) {
            setCategory({
                id: category._id,
                category_name: category.category_name,
                category_description: category.category_description
            })

            setExistingImage(category.category_image);
        }

    }, [])


    let handelInputChange = (e) => {
        setCategory((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    let handelFileChange = (e) => {
        setCategory((prev) => ({
            ...prev,
            category_image: e.target.files[0]
        }))
    }


    async function handelSubmit(e) {
        e.preventDefault();
        try {

            let formdata = new FormData();
            formdata.append("category_name", category.category_name)
            formdata.append("category_description", category.category_description)
            formdata.append("category_image", category.category_image)
            formdata.append("id", category.id)

            let response = await api.post("/admin/updateCategory", formdata, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })

            if (response.data.success) {
                alert(response.data.message);
                navigate("/categories");
            }

        } catch (e) {
            alert(e.response.data.message);
            navigate("/categories");
        }
    }


    return (
        <>
            <main role="main" className="main-content">
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <h2 className="page-title">Category Form</h2>
                            <div className="card-deck">
                                <div className="card shadow mb-4">
                                    <div className="card-body">
                                        <form onSubmit={handelSubmit}>
                                            <div className="form-group row">
                                                <label htmlFor="inputEmail3" className="col-sm-3 col-form-label">Category Name</label>
                                                <div className="col-sm-9">
                                                    <input type="text" className="form-control" value={category.category_name} onChange={handelInputChange} id="inputEmail3" name='category_name' placeholder="Nail Arts" />
                                                </div>
                                            </div>

                                            <div className="form-group row">
                                                <label className="col-sm-3" htmlFor="exampleFormControlTextarea1">Category Description</label>
                                                <div className="col-sm-9">
                                                    <textarea className="form-control" value={category.category_description} onChange={handelInputChange} id="exampleFormControlTextarea1" name='category_description' rows={2} defaultValue={""} placeholder='Description' />
                                                </div>
                                            </div>
                                            <div className="form-group row">
                                                <label htmlFor="inputPassword3" className="col-sm-3 col-form-label">Category Image</label>
                                                <div className="col-sm-9">
                                                    <input type="file" className="form-control" onChange={handelFileChange} name='category_image' id="inputPassword3" />
                                                    <img src={existingImage ? `https://salon-api-project-backend.onrender.com${existingImage}` : "../assets/avatars/face-4.jpg"} alt="" />
                                                </div>

                                            </div>

                                            <div className="form-group mb-2">
                                                <input type="submit" className="btn btn-primary" value={"Submit"} />
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div> {/* / .card-desk*/}
                        </div> {/* .col-12 */}
                    </div> {/* .row */}
                </div> {/* .container-fluid */}
            </main> {/* main */}


        </>
    )
}

export default EditCategory
