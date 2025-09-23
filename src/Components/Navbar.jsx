import React from 'react'

function navBar({mobileSidebarController}) {
  return (
    <div className='w-full px-2 md:px-5 py-1 flex items-center justify-between'>
        {/* Left Side Part */}
        <div className='flex items-center gap-2'>
        <div className=" md:hidden relative h-8 w-8 p-1 bg-gradient-to-br from-fuchsia-500 to-purple-500 rounded-lg flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="rgba(255,255,255,1)"
            className="h-6 w-6"
          >
            <path d="M13 9H21L11 24V15H4L13 0V9ZM11 11V7.22063L7.53238 13H13V17.3944L17.263 11H11Z"></path>
          </svg>
          <div className="h-3 w-3 bg-white rounded-full absolute -bottom-0 animate-ping"></div>
        </div>
        <svg className='h-6 w-6' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="rgba(194,77,243,1)"><path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z"></path></svg>
        <input type="text" className='hidden md:block w-96 font-semibold px-5 py-1 rounded-full outline-none bg-white border-[1px] border-zinc-200' placeholder='Search....' />
        </div>

        {/* Right Side Part */}
        <div className='flex items-center gap-2'>
            <div className='hidden md:block cursor-pointer relative'>
            <svg className='h-6 w-6' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="rgba(194,77,243,1)"><path d="M22 20H2V18H3V11.0314C3 6.04348 7.02944 2 12 2C16.9706 2 21 6.04348 21 11.0314V18H22V20ZM5 18H19V11.0314C19 7.14806 15.866 4 12 4C8.13401 4 5 7.14806 5 11.0314V18ZM9.5 21H14.5C14.5 22.3807 13.3807 23.5 12 23.5C10.6193 23.5 9.5 22.3807 9.5 21Z"></path></svg>
            <div className='h-2 w-2 animate-ping absolute top-0 right-0 rounded-full bg-[#c14ef3]'></div>
            </div>

            <div className='flex items-center border-[1px] border-zinc-300 px-1 md:px-2 py-1 rounded-full cursor-pointer'>
                <div className='rounded-full h-8 w-8  md:mr-2 overflow-hidden'>
                    <img className='h-full w-full' src="https://img.freepik.com/premium-photo/3d-cartoon-man-character-cute-mdile-yellow-background_979520-20893.jpg" alt="Profile Picture" />
                </div>
                <div className='hidden md:flex'>
                <h4>Profile</h4>
                <svg  className="w-6 h-6 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="rgba(194,77,243,1)"><path d="M12 15.0006L7.75732 10.758L9.17154 9.34375L12 12.1722L14.8284 9.34375L16.2426 10.758L12 15.0006Z"></path></svg>
                </div>

            </div>
                <svg onClick={mobileSidebarController} className='md:hidden w-8 h-8 cursor-pointer' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="rgba(194,77,243,1)"><path d="M3 4H21V6H3V4ZM9 11H21V13H9V11ZM3 18H21V20H3V18Z"></path></svg>
        </div>
    </div>
  )
}

export default navBar