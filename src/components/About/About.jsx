import TechCard from '../TechCard/TechCard'
import { techStackData } from '../../assets/constances/techStackData'
import circlebg from '../../assets/images/circlebg.png'
import subwave1 from '../../assets/images/subwave1.png'

const About = () => {

  return (
    <div name="about" className='bg-bg_primary w-full pt-4 pb-3 md:pt-16 px-10 lg:px-36 md:px-20 relative overflow-hidden'>
        <img className='absolute opacity-70 dark:opacity-50 rotate-180 scale-[70%] -right-[17rem] -top-[9rem]' src={'https://media-public.canva.com/NFVXc/MAFiPENFVXc/1/s.svg'}/>
        <img className='absolute opacity-80 rotate-180 scale-[70%] -right-[26rem] -top-[13rem]' src={subwave1}/>
        <img className='w-[20rem] absolute -left-20 top-[13rem] opacity-15' src={circlebg}/>
        <img className='w-[20rem] absolute -right-24 bottom-[5rem] opacity-15' src={circlebg}/>

        <h1 className='text-3xl md:text-5xl font-bold text-text_primary dark:text-white w-full text-center'>About Me</h1>

        <section>
            <h2 className='mb-4 text-text_secondary mt-10 text-2xl md:text-3xl font-bold'>Something about me</h2>

            <p className='text-lg text-gray-500 dark:text-white'>
                I'm Felix Nguyen, a software engineer with a CS degree from UTSA. I like taking messy problems and turning them into software people actually want to use, whether that's <strong>full-stack apps, AI workflows, or automating the boring stuff</strong>.
            </p>

            <br/>

            <p className='text-lg text-gray-500 dark:text-white'>
                Across school and work, I've built for web, desktop, and mobile, getting my hands dirty with APIs, databases, cloud setups, and CI/CD.
            </p>

            <br/>

            <p className='text-lg text-gray-500 dark:text-white'>
                Right now, I'm especially drawn to AI, fintech, and developer tooling, and I care just as much about how a system behaves in production as I do about the code itself.
            </p>
        </section>

        <section>
            <h2 className='mb-8 text-text_secondary mt-10 text-2xl md:text-3xl font-bold'>Tech-stack and Tools</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 justify-items-center'>
                {techStackData.map((tech, index) => {
                    return <TechCard key={index} img={tech.img} name={tech.name}/>
                })}
            </div>
        </section>

    </div>
  )
}

export default About