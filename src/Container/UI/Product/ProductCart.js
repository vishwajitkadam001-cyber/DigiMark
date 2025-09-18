import UIBody from "../../../Component/UI/UIBody";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { MdOutlineDoubleArrow } from "react-icons/md";
import { useState } from "react";

const ProductCart = () => {
    const [quantity, setQuantity] = useState(0);
    const increase = () => {
        setQuantity(prev => prev + 1);
    };
    const decrease = () => {
        setQuantity(prev => (prev > 1 ? prev - 1 : 0));
    };
    const price = 499; // base price
    const gstRate = 0.18; // 18%

    const gstAmount = price * gstRate;
    const totalPrice = price + gstAmount;
    return (
        <UIBody
            content={
                <section className="productCart pt-24 pb-20 text-white">
                    <div className="flex justify-center text-4xl font-semibold pb-12">Cart</div>
                    <div className='flex items-center flex-wrap gap-4 ps-5 md:ps-10 lg:px-14 text-slate-300 pb-4 font-medium    ' >
                        <Link to={'/'} className='flex items-center gap-2'><FaHome /> Home</Link> <span><MdOutlineDoubleArrow /></span>
                        <Link to={'/products'} >Products</Link><span><MdOutlineDoubleArrow /></span><Link to={'/product-view'} >Product View</Link><span><MdOutlineDoubleArrow /></span>Cart
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-7 px-5 md:px-10 lg:px-14 gap-7 relative">
                        <div className="col-span-4 md:col-span-8 lg:col-span-5 overflow-x-auto scrollbar-div">
                            <table className=" w-full min-w-max border-spacing-y-4 border-separate text-slate-300">
                            <thead>
                                <tr>
                                    <th className="p-2 text-start">Product Details</th>
                                    <th className="p-2">Quantity</th>
                                    <th className="p-2">Price</th>
                                    <th className="p-2">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border border-slate-600 p-2 bg-slate-800 group rounded-l-lg flex items-center gap-3">
                                        <div className="px-2.5 py-1 rounded bg-slate-700 ">
                                        <button className="group-hover:scale-150 transition-all">x</button>
                                        </div>
                                        <Link to={'/product-view'} className="flex items-center flex-wrap md:flex-wrap gap-3">
                                            <img src="../assets/img/robot-2.png" className='w-32 md:w-24 object-contain' />
                                        <div className="border-b group-hover:border-gray-300 border-b-transparent">
                                            Fire detection alarm    
                                        </div>
                                        </Link>    
                                    </td>
                                    <td className="border border-slate-600 p-2 bg-slate-800 text-center ">
                                        <div className="flex gap-2 items-center justify-evenly">
                                            <button onClick={decrease} className="px-2 border border-gray-500 bg-slate-600">-</button>
                                            <span>{quantity}</span>
                                            <button onClick={increase} className="px-2 border border-gray-500 bg-slate-600">+</button>
                                        </div>
                                    </td>
                                    <td className="border border-slate-600 p-2 bg-slate-800 text-center">₹499.00</td>
                                    <td className="border border-slate-600 p-2 bg-slate-800 rounded-r-lg">
                                        <div className="flex gap-4 items-center justify-center" >
                                            <span className="text-xs text-slate-400">{quantity}</span> x
                                            <div className=""> ₹{totalPrice.toFixed(2)}</div>
                                            <span></span>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="border border-slate-600 p-2 bg-slate-800 group rounded-l-lg flex items-center gap-3">
                                        <div className="px-2.5 py-1 rounded bg-slate-700 ">
                                        <button className="group-hover:scale-150 transition-all">x</button>
                                        </div>
                                        <Link className="flex items-center flex-wrap md:flex-wrap gap-3">
                                            <img src="../assets/img/robot-2.png" className='w-32 md:w-24 object-contain' />
                                        <div className="border-b group-hover:border-gray-300 border-b-transparent">
                                            Fire detection alarm    
                                        </div>
                                        </Link>    
                                    </td>
                                    <td className="border border-slate-600 p-2 bg-slate-800 text-center ">
                                        <div className="flex gap-2 items-center justify-evenly">
                                            <button onClick={decrease} className="px-2 border border-gray-500 bg-slate-600">-</button>
                                            <span>{quantity}</span>
                                            <button onClick={increase} className="px-2 border border-gray-500 bg-slate-600">+</button>
                                        </div>
                                    </td>
                                    <td className="border border-slate-600 p-2 bg-slate-800 text-center">₹499.00</td>
                                    <td className="border border-slate-600 p-2 bg-slate-800 rounded-r-lg">
                                        <div className="flex gap-4 items-center justify-center" >
                                            <span className="text-xs text-slate-400">{quantity}</span> x
                                            <div className=""> ₹{totalPrice.toFixed(2)}</div>
                                            <span></span>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td className="border border-slate-600 p-2 bg-slate-800 group rounded-l-lg flex items-center gap-3">
                                        <div className="px-2.5 py-1 rounded bg-slate-700 ">
                                        <button className="group-hover:scale-150 transition-all">x</button>
                                        </div>
                                        <Link className="flex items-center flex-wrap md:flex-wrap gap-3">
                                            <img src="../assets/img/robot-2.png" className='w-32 md:w-24 object-contain' />
                                        <div className="border-b group-hover:border-gray-300 border-b-transparent">
                                            Fire detection alarm    
                                        </div>
                                        </Link>    
                                    </td>
                                    <td className="border border-slate-600 p-2 bg-slate-800 text-center ">
                                        <div className="flex gap-2 items-center justify-evenly">
                                            <button onClick={decrease} className="px-2 border border-gray-500 bg-slate-600">-</button>
                                            <span>{quantity}</span>
                                            <button onClick={increase} className="px-2 border border-gray-500 bg-slate-600">+</button>
                                        </div>
                                    </td>
                                    <td className="border border-slate-600 p-2 bg-slate-800 text-center">₹499.00</td>
                                    <td className="border border-slate-600 p-2 bg-slate-800 rounded-r-lg">
                                        <div className="flex gap-4 items-center justify-center" >
                                            <span className="text-xs text-slate-400">{quantity}</span> x
                                            <div className=""> ₹{totalPrice.toFixed(2)}</div>
                                            <span></span>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                            </table>
                        </div>
                        <div className="col-span-4 md:col-span-4 lg:col-span-2 md:w-[100%] lg:w-[100%] h-auto">
                            <div className="p-5 bg-slate-800 rounded-lg border border-slate-500 sticky top-20 mb-4 ">
                                <p className="text-xl font-semibold lg:text-2xl pb-5 text-pink-600 text-center lg:text-left">Summery</p>
                                <div className="flex justify-between pb-3 text-sm">
                                    Subtotal 
                                    <span>₹499.00</span>
                                </div>
                                <div className="flex justify-between pb-3 text-sm border-b border-b-slate-700 mb-5">
                                    GST 18% 
                                    <span>₹18.00</span>
                                </div>
                                <div className="flex justify-between pb-2 text-md md:text-lg">
                                    Total
                                    <span>₹517.00</span>
                                </div>
                                <p className="text-xs pb-1 text-pink-600">Enter coupon code here</p>
                                <input type="text" placeholder="Enter Code" className="w-[50%] md:w-[100%] rounded px-2 lg:px-3 lg:py-1.5 py-2 md:py-1 outline-none  text-sm md:text-xs lg:text-sm bg-slate-700 border border-slate-600"/> <br/>
                                <button className='px-5 py-2 lg:py-2.5 my-4 w-[100%] md:text-sm  bg-black text-white hover:bg-gray-950 rounded-md'>Check Out</button>
                                <p className="text-xl pb-1 md:text-lg">We Accept</p>
                                <div className="flex flex-wrap gap-3 md:gap-1">
                                    <img src="../assets/img/g-pay.png" className='w-20 h-10 md:w-14 md:h-7 object-contain bg-slate-100 rounded px-2' />
                                    <img src="../assets/img/PhonePe-Logo.png" className='w-20 h-10 md:w-14 md:h-7 object-contain bg-slate-100 px-2 rounded' />
                                    <img src="../assets/img/Paytm_logo.png" className='w-20 h-10 md:w-14 md:h-7 object-contain bg-slate-100 px-2 rounded' />
                                </div>
                            </div>
                        </div>
                    </div>

                </section>
            }
        />
    )
}

export default ProductCart;