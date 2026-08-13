import React from 'react'
import { Utensils, ShoppingCart,UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Navbar() {
    const { cartData } = useCart();
    return (
        <>
            <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur" >
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
                            <Utensils className="h-5 w-5" />
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-slate-900">Bistro</h2>
                            <p className="text-xs text-slate-500">Fresh & Delicious</p>
                        </div>
                    </div>
                    <div className='flex gap-4'>
                        <Link to={'/'} className="relative flex items-center gap-2 rounded-xl  px-4 py-2.5 text-sm font-semibold text-orange-500 transition">
                        <UserRound className='h-4 w-4'/>Login</Link>
                        <Link to={'/cart'} className="relative flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800">
                            <ShoppingCart className="h-4 w-4" />
                            Cart
                            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs">{cartData.length}</span>
                        </Link>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Navbar