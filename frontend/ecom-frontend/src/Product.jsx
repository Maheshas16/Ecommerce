import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import axios from 'axios';
import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';

const Product = () => {
  const [show, setShow] = useState(false);
  const [show2, setShow2] = useState(false)

  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true)

  const [ProductName, setProductName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState(0)

  const [fetchProduct, setfetchAllProduct] = useState([])
  const [clickedProduct, setClickedProduct] = useState({})

  const [editName, setEditName] = useState()
  const [editDescription, setEditDescription] = useState()
  const [editPrice, setEditPrice] = useState()

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  let handleSubmit = async (e) => {
    e.preventDefault()
    console.log("submit is called")
    let data = {
      name: ProductName,
      description: description,
      price: price
    }
    console.log("created products", data)
    let result = await axios.post('http://localhost:7654/createProduct', data)
    console.log(result.data)
    alert(result.data.message)
    handleClose();
  }

  let fetchAllProducts = async () => {
    let response = await axios.get("http://localhost:7654/fetchAllProducts")
    console.log(response.data.products)
    setfetchAllProduct(response.data.products)
  }

  let getSingleProductDetails = async (id) => {
    console.log("trying to edit the product with product id", id)
    let url = 'http://localhost:7654/getSingleProduct/' + id
    let response = await axios.get(url)
    console.log(response.data)
    setClickedProduct(response.data.result)
    setShow2(true)
  }

  let handleEdit = async (e) => {
    e.preventDefault()
    console.log("editing single product")
    let data = {
      name: ProductName,
      description: description,
      price: price
    }
    console.log(data)
    let url = "http://localhost:7654/editSingleProduct/" + clickedProduct._id
    let response = await axios.put(url, data)
    console.log(response.data)
    alert(response.data.message)
    handleClose2();
  }

  let deleteSingleProduct = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?")
    if(!confirmDelete) return;
    console.log("Deleting Single Product", id)
    let url = 'http://localhost:7654/deleteSingleProduct/' + id
    let response = await axios.delete(url)
    console.log(response.data)
    alert(response.data.message)
  }


  useEffect(() => {
    fetchAllProducts()
  }, [])

  useEffect(() => {
    console.log(clickedProduct)
    setProductName(clickedProduct.name)
    setDescription(clickedProduct.description)
    setPrice(clickedProduct.price)
  }, [clickedProduct])

  return (
    <>
      {/* <div style={{ marginTop: "20px",marginLeft:"200px" }}>
        <Button variant="primary" onClick={handleShow}>
          create Products
        </Button>
      </div> */}


      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Create Products</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form action="" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <input type="text" placeholder='enter product name' onChange={(e) => { setProductName(e.target.value) }} />
            <input type="text" placeholder='enter product description' onChange={(e) => { setDescription(e.target.value) }} />
            <input type="number" placeholder='enter product price' onChange={(e) => { setPrice(e.target.value) }} />
            <input type="submit" name="" id="" onClick={handleSubmit} />
          </form>
          {/* <Navigate to='products' replace></Navigate> */}
        </Modal.Body>
        {/* <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary">Understood</Button>
        </Modal.Footer> */}
      </Modal>

      <Modal
        show={show2}
        onHide={handleClose2}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title >Edit Product</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form action="" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <input type="text" placeholder='enter product name' value={ProductName} onChange={(e) => { setProductName(e.target.value) }} />
            <input type="text" placeholder='enter product description' value={description} onChange={(e) => { setDescription(e.target.value) }} />
            <input type="number" placeholder='enter prodct price' value={price} onChange={(e) => { setPrice(e.target.value) }} />
            <input type="submit" onClick={handleEdit} />
          </form>
        </Modal.Body>
      </Modal>

      <h1 style={{color:"blue"}}>Products Lists</h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center", marginTop: "20px" }}>
        {
          fetchProduct.map((item) => {
            return (
              <>
                <div style={{ border: "solid gold 3px", borderRadius: "20px", backgroundColor: "", width: "300px", padding: "10px"}}>
                  <div>
                    <p>ProductName: <b>{item.name}</b></p>
                    <p>ProductDescription: <b>{item.description}</b></p>
                    <p>ProductPrice: <b>{item.price}</b></p>
                  </div>
                  {/* <div>
                    <div style={{ display: "flex",gap:"130px"}}>
                      <Button variant="" onClick={() => { getSingleProductDetails(item._id) }}><i class="bi bi-pencil-square" style={{color:"blue"}}></i>
                      </Button>
                      <Button variant="" onClick={() => { deleteSingleProduct(item._id) }} ><i class="bi bi-trash3 btn" style={{color:"red"}}></i>
                      </Button>
                    </div>
                  </div> */}
                </div>
              </>
            )
          })
        }
      </div>
    </>
  );
}

export default Product;