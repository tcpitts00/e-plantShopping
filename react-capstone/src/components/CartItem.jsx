import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => { //Function handleContinueShopping() from ProductList.jsx
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {
    const total = cart.reduce((total, item) => total + parseFloat(item.cost.substring(1)) * item.quantity,0); //, 0 is VERY IMPORTANT! There will be a rendering error if total can not display a number!
    return total; 
  };

  const handleContinueShopping = (e) => {
    onContinueShopping(e);
  };

  const handleCheckOutShopping = () => {
    alert('WIP Functionality');
  }


  const handleIncrement = (item) => {
    dispatch(updateQuantity({name: item.name, quantity: item.quantity + 1}));
  };

  const handleDecrement = (item) => {
    dispatch(updateQuantity({name: item.name, quantity: item.quantity - 1}));
  };

  const handleRemove = (item) => {
    dispatch(removeItem({name: item.name}));
  };

  // Calculate total cost based on quantity for an item
  const calculateTotalCost = (item) => {
    const total = parseFloat(item.cost.substring(1)) * item.quantity;
    return total;
  };

  return (
    <div className="cart-container">
      {/*Top Screen */}
      <h2 style={{ color: 'black' }}>Total Cart Amount: ${calculateTotalAmount()}</h2>

      {/*Will contain all items that users add to cart through iterative .map*/}
      <div>
        {cart.map(item => (

          <div className="cart-item" key={item.name}>

            <img className="cart-item-image" src={item.image} alt={item.name} /> {/*Item picture*/}

            <div className="cart-item-details"> {/*Container for all other Item Details */}
              <div className="cart-item-name">{item.name}</div> {/*Name of Item */}
              <div className="cart-item-cost">{item.cost}</div> {/*Unit Price of Item */}

              {/*Contains the buttons capable of adding/lowering quantity of an item */}
              <div className="cart-item-quantity">
                <button className="cart-item-button cart-item-button-dec" onClick={() => handleDecrement(item)}>-</button>
                <span className="cart-item-quantity-value">{item.quantity}</span> {/*Current Quantity */}
                <button className="cart-item-button cart-item-button-inc" onClick={() => handleIncrement(item)}>+</button>
              </div>
              {/* */}

              <div className="cart-item-total">Total: ${calculateTotalCost(item)}</div> {/*Card display of total Unit Price */}
              <button className="cart-item-delete" onClick={() => handleRemove(item)}>Delete</button> {/*Removes item from Cart Array */}
            </div>

          </div>
        ))}
      </div>
      {/*End of Card Display */}

      <div style={{ marginTop: '20px', color: 'black' }} className='total_cart_amount'></div> {/*Current Empty PlaceHolder Element*/}

      <div className="continue_shopping_btn">
        {/*Calls to call a passed function from ProductList.jsx: handleContinueShopping referenced by the passed reference variable: onContinueShopping */}
        <button className="get-started-button" onClick={(e) => handleContinueShopping(e)}>Continue Shopping</button>
        <br />
        <button className="get-started-button1" onClick={handleCheckOutShopping}>Checkout</button> {/*No Functionality yet, but it will console.log the cart and wipe everything*/}
      </div>

    </div>
  );
};

export default CartItem;


