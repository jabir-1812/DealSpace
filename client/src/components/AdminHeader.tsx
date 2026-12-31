import React from 'react'
import { Link } from 'react-router-dom'

export default function AdminHeader() {
  return (
    <div>
            <div className="bg-darker-green px-1 lg:px-10 py-3 text-emerald flex justify-between items-center shadow-lg">
                <Link to="#"><h1 className="md:text-2xl font-bold">DealSpace Admin</h1></Link>
                <div className="flex gap-2 justify-between items-center">
                   
                </div>
            </div>
        </div>
  )
}
