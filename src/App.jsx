import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Users from "./Pages/Users";
import Categories from "./Pages/Categories";
import Login from "./Pages/Login";
import AddCategory from "./Pages/AddCategory";
import EditCategory from "./Pages/EditCategory";

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/dashboard" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/" element={<Login />} />
          <Route path="/addcategory" element={<AddCategory />} />
          <Route path="/editcategory/:id" element={<EditCategory />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
