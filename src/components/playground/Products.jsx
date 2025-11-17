const Products = ({products}) => {
  return (
    <div className='row text-center'>
        <div className="col-md-12">
            <h1>Products List</h1>
            <ul>
                {
                   products && products.map(function(product,index){
                        return(
                            <li className="list-group-item" key={index}>{product}</li>
                        )
                    })
                }
            </ul>
        </div>
        
    </div>
  )
}

export default Products