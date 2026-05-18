import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo'

function Footer() {
  return (
    <section className="py-10 bg-yellow-600 text-black border-t-2 border-black shadow-lg">

      <div className="mx-auto max-w-7xl px-4">

        <div className="flex flex-wrap">

          {/* Logo + copyright */}
          <div className="w-full md:w-1/2 lg:w-5/12 p-6">

            <div className="mb-4">
              <Logo width="100px" />
            </div>

            <p className="text-sm font-medium text-black/80">
              © 2026 My Blog. All Rights Reserved.
            </p>

          </div>

          {/* Company */}
          <div className="w-full md:w-1/2 lg:w-2/12 p-6">
            <h3 className="mb-4 font-bold uppercase">Company</h3>
            <ul className="space-y-2">
              <li><Link className="hover:bg-black hover:text-yellow-400 px-2 py-1 rounded" to="/">Features</Link></li>
              <li><Link className="hover:bg-black hover:text-yellow-400 px-2 py-1 rounded" to="/">Pricing</Link></li>
              <li><Link className="hover:bg-black hover:text-yellow-400 px-2 py-1 rounded" to="/">Affiliate</Link></li>
              <li><Link className="hover:bg-black hover:text-yellow-400 px-2 py-1 rounded" to="/">Press Kit</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="w-full md:w-1/2 lg:w-2/12 p-6">
            <h3 className="mb-4 font-bold uppercase">Support</h3>
            <ul className="space-y-2">
              <li><Link className="hover:bg-black hover:text-yellow-400 px-2 py-1 rounded" to="/">Help</Link></li>
              <li><Link className="hover:bg-black hover:text-yellow-400 px-2 py-1 rounded" to="/">Contact</Link></li>
              <li><Link className="hover:bg-black hover:text-yellow-400 px-2 py-1 rounded" to="/">Account</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="w-full md:w-1/2 lg:w-3/12 p-6">
            <h3 className="mb-4 font-bold uppercase">Legal</h3>
            <ul className="space-y-2">
              <li><Link className="hover:bg-black hover:text-yellow-400 px-2 py-1 rounded" to="/">Terms</Link></li>
              <li><Link className="hover:bg-black hover:text-yellow-400 px-2 py-1 rounded" to="/">Privacy</Link></li>
            </ul>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Footer