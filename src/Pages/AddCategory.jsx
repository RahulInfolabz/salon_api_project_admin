import React, { useState } from 'react'
import Header from '../Common/Header'
import Aside from '../Common/Aside'
import api from '../Utils/AxiosConfig';
import { useNavigate } from 'react-router-dom';

function AddCategory() {
    return (
        <div className='wrapper'>
            <Header />
            <Aside />
            <AddCategoryForm />
        </div>
    )
}

function AddCategoryForm() {

    let [category, setCategory] = useState({
        category_name: "",
        category_description: "",
        category_image: null
    });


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

    let navigate = useNavigate();

    let handelSubmit = async (e) => {
        e.preventDefault();
        try {

            let formdata = new FormData()
            formdata.append("role", "Admin")
            formdata.append("category_name", category.category_name)
            formdata.append("category_description", category.category_description)
            formdata.append("category_image", category.category_image)


            let response = await api.post("/admin/addCategory", formdata, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })


            if (response.data.success) {
                alert(response.data.message);
                navigate("/categories")
            }

        } catch (e) {
            alert(e.response.data.message)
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
                                                    <input type="text" className="form-control" id="inputEmail3" name='category_name' onChange={handelInputChange} value={category.category_name} placeholder="Nail Arts" />
                                                </div>
                                            </div>

                                            <div className="form-group row">
                                                <label className="col-sm-3" htmlFor="exampleFormControlTextarea1">Category Description</label>
                                                <div className="col-sm-9">
                                                    <textarea className="form-control" id="exampleFormControlTextarea1" name='category_description' value={category.category_description} onChange={handelInputChange} rows={2} defaultValue={""} placeholder='Description' />
                                                </div>
                                            </div>
                                            <div className="form-group row">
                                                <label htmlFor="inputPassword3" className="col-sm-3 col-form-label">Category Image</label>
                                                <div className="col-sm-9">
                                                    <input type="file" className="form-control" onChange={handelFileChange} name='category_image' id="inputPassword3" />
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

export default AddCategory
