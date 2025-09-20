import {FaFacebookF} from 'react-icons/fa'
import {FaTelegram} from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-gray-500 px-4 md:px-16 lg:px-28 py-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className='text-center'>
          <h2 className="text-lg font-bold mb-4">About Me</h2>
          <p className="text-gray-300">My name is Ha Hou Yuan</p>
        </div>
        <div className='text-center'>
          <h2 className="text-lg font-bold mb-4">Quick Links</h2>
          <ul>
            <li>
              <a href="" className="hover:underline text-gray-300">
                Instagram
              </a>
            </li>
            <li>
              <a href="" className="hover:underline text-gray-300">
                Facebook
              </a>
            </li>
          </ul>
        </div>
        <div className="text-center">
          <h2 className="text-lg font-bold mb-4">Follow Us</h2>
          <ul className="flex space-x-4 justify-center">
            <li><FaFacebookF/>
              <a href="" className="hover:underline text-gray-300">
                Instagram
              </a>
            </li>
            <li><FaTelegram/>
              <a href="" className="hover:underline text-gray-300">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-600 mt-4 text-gray-100 text-center">
        <p>Welcome To Houyu Page</p>
      </div>
    </footer>
  );
}
