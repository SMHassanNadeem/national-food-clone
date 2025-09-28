import { Link } from 'react-router-dom'
import g1 from './assets/gallery/g1.jpg'
import g2 from './assets/gallery/g2.jpg'
import g3 from './assets/gallery/g3.png'
import g4 from './assets/gallery/g4.png'
import g5 from './assets/gallery/g5.png'
import g6 from './assets/gallery/g6.png'
import g7 from './assets/gallery/g7.jpg'
import g8 from './assets/gallery/g8.png'
export default function HomeGallery() {
    return (
        <div className="bg-white p-[10px] m-auto w-[100vw] xl:container">
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-[10px] '>
                <Link className="text-white !no-underline" to={"/"}>
                    <div className='"relative aspect-[16/9] w-full overflow-hidden rounded'>
                        <img loading="lazy" src={g1} className='w-full h-full object-cover' />
                        <div className='absolute mt-[-100px] z-10 '>
                            <p className=' text-4xl '>Recipe Mixes</p>
                            <p className='border-b-8 border-purple-500 text-2xl md:text-lg lg:text-2xl'>A new Look with the same great taste</p>
                        </div>
                    </div>
                </Link>
                <Link className="text-white !no-underline " to={"/"}>
                <div className='"relative aspect-[16/9] w-full overflow-hidden rounded'>
                    <img loading="lazy" src={g2} className='w-full h-full object-cover' />
                    <div className='absolute mt-[-100px] z-10  '>
                        <p className=' text-4xl '>Recipe Mixes</p>
                        <p className='border-b-8 border-purple-500 text-2xl md:text-lg lg:text-2xl'>A new Look with the same great taste</p>
                    </div>
                    </div>
                </Link>
                <Link className="text-white !no-underline" to={"/"}>
                <div className='"relative aspect-[16/9] w-full overflow-hidden rounded'>
                    <img loading="lazy" src={g3} className='w-full h-full object-cover' />
                    <div className='absolute mt-[-100px] z-10  '>
                        <p className=' text-4xl '>Recipe Mixes</p>
                        <p className='border-b-8 border-purple-500 text-2xl md:text-lg lg:text-2xl'>A new Look with the same great taste</p>
                    </div>
                    </div>
                </Link>
                <Link className="text-white !no-underline" to={"/"}>
                <div className='"relative aspect-[16/9] w-full overflow-hidden rounded'>
                    <img loading="lazy" src={g4} className='w-full h-full object-cover' />
                    <div className='absolute mt-[-100px] z-10  '>
                        <p className=' text-4xl '>Recipe Mixes</p>
                        <p className='border-b-8 border-purple-500 text-2xl md:text-lg lg:text-2xl'>A new Look with the same great taste</p>
                    </div>
                    </div>
                </Link>
                <Link className="text-white !no-underline" to={"/"}>
                <div className='"relative aspect-[16/9] w-full overflow-hidden rounded'>
                    <img loading="lazy" src={g5} className='w-full h-full object-cover' />
                    <div className='absolute mt-[-100px] z-10  '>
                        <p className=' text-4xl '>Recipe Mixes</p>
                        <p className='border-b-8 border-purple-500 text-2xl md:text-lg lg:text-2xl'>A new Look with the same great taste</p>
                    </div>
                    </div>
                </Link>
                <Link className="text-white !no-underline" to={"/"}>
                <div className='"relative aspect-[16/9] w-full overflow-hidden rounded'>
                    <img loading="lazy" src={g6} className='w-full h-full object-cover' />
                    <div className='absolute mt-[-100px] z-10 galleryItem '>
                        <p className=' text-4xl text-white !z-60'>Recipe Mixes</p>
                        <p className='border-b-8 border-purple-500 text-2xl md:text-lg lg:text-2xl text-white !z-60'>A new Look with the same great taste</p>
                    </div>
                    </div>
                </Link>
                <Link className="text-white !no-underline" to={"/"}>
                <div className='"relative aspect-[16/9] w-full overflow-hidden rounded'>
                    <img loading="lazy" src={g7} className='w-full h-full object-cover' />
                    <div className='absolute mt-[-100px] z-10  '>
                        <p className=' text-4xl '>Recipe Mixes</p>
                        <p className='border-b-8 border-purple-500 text-2xl md:text-lg lg:text-2xl'>A new Look with the same great taste</p>
                    </div>
                    </div>
                </Link>
                <Link className="text-white !no-underline" to={"/"}>
                <div className='"relative aspect-[16/9] w-full overflow-hidden rounded'>
                    <img loading="lazy" src={g8} className='w-full h-full object-cover' />
                    <div className='absolute mt-[-100px] z-10'>
                        <p className=' text-4xl '>Recipe Mixes</p>
                        <p className='border-b-8 border-purple-500 text-2xl md:text-lg lg:text-2xl'>A new Look with the same great taste</p>
                    </div>
                    </div>
                </Link>
            </div>
        </div>
    )
}
