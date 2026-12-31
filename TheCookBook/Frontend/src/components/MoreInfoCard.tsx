import clsx from 'clsx';
import { DynamicIcon } from 'lucide-react/dynamic';

interface MoreInfoCardData{
   icon: any;
    desc:string;
    heading?:string
}

const MoreInfoCard = ({data,Bgcolor,displayOrientation}:{data:MoreInfoCardData[],Bgcolor:string,displayOrientation?:string}) => {
  return (
    <div className={clsx(`w-[80%] px-3 py-5 rounded-lg flex justify-center ${Bgcolor}`)}>
    {
        data?.map((item:MoreInfoCardData)=>(
            <div className={`flex ${displayOrientation} items-center justify-center gap-6 border-r w-1/3 last:border-r-0 border-gray-300`}>
                <div className='rounded-full bg-[#FDF8F3] w-24 h-24 flex justify-center items-center'>
<DynamicIcon name={item.icon} className='w-16 h-20 font-light text-primary'/>
</div>
<div className='flex flex-col justify-center gap-5'>
   {item.heading&&<h1 className='font-ibmPlex font-bold text-xl'>{item.heading}</h1>}
   <p className='font-workSans leading-4 text-sm font-light text-gray-600'>{ item.desc.split('\n').map(para=>(<p>{para}</p>))}</p>

    </div>

            </div>
        ))
    }  
    </div>
  )
}

export default MoreInfoCard
