import React from 'react'
import Header from './Header'
import Footer from './Footer'

const UIBody = (props) => {
  return (
    <div>
        <Header />
        <main className='main-area fix' >
            {props.content}
        </main>
        <Footer />
    </div>
  )
}

export default UIBody
