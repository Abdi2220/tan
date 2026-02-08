import {NavLink} from 'react-router'


const NavbarAdmin = () => {

  return (
    <nav className='flex flex-col justify-between w-1/5 h-screen min-h-screen p-6 text-black bg-blue-900'>

        <div>
            <div className='mb-6'>
               <a className='text-xl font-extrabold uppercase font-sarif'>Faglige fornyelser a/s</a> 
            </div>

            <menu className='space-y-4'>

              <li className='hover hover:text-white'>
                <NavLink to="/">forsiden</NavLink>
              </li>

              <li className='hover hover:text-white'>
                <NavLink to="/admin" end>ADMIN dashboard</NavLink>
              </li>

             

              <li className='hover hover:text-white'>
                <NavLink to="/admin/createreview">Tilføj review</NavLink>
              </li>

              <li className='hover hover:text-white'>
                <NavLink to="/admin/sletreview">Slet review</NavLink>
              </li>

              <li className='hover hover:text-white'>
                <NavLink to="/admin/creategame">Create Game</NavLink>
              </li>

              <li className='hover hover:text-white'>
                <NavLink to="/admin/sletgame">Slet Game</NavLink>
              </li>


            </menu>
        </div>

    </nav>
  )
}

export default NavbarAdmin

