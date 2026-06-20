import { Outlet, Link } from 'react-router';
import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { User } from 'lucide-react';
import HeroSection from '@/section/HeroSection/HeroSection';
import { Button } from '@base-ui/react';
import Navbar from '@/components/navbar';
import Companies from '@/section/CompaniesSection/Companies';
import PortofolioSection from '@/section/PortofolioSection/PortofolioSection';
import Expertise from '@/section/ServicesSection/Expertise';
import OurBenifits from '@/section/ServicesSection/OurBenifits';
import Process from '@/section/ProcessSection/Process';
import ProgressProcess from '@/section/ProcessSection/ProgressProcess';
import TestimonialsSection from '@/section/TestimonialsSection/TestimonialsSection';
import Reward from '@/section/RewardSection/Reward';
import ContactUs from '@/section/RewardSection/ContactUs';
import Footer from '@/section/Footer/Footer';

export default function MainLayout() {
	return (
		<div className='min-h-screen flex flex-col bg-slate-50'>
			{/* Navbar UI */}
			
			<Navbar/>
            
			{/* Main Content */}
			<main className='flex-grow '>
				<Outlet />
				<HeroSection/>
				<Companies/>
				<PortofolioSection/>
				<Expertise/>
				<OurBenifits/>
				<Process/>
				<ProgressProcess/>
				<TestimonialsSection/>
				 <Reward/>
				 <ContactUs/>
			</main>

			{/* Footer UI */}
			<footer className='border-t bg-white p-6 text-center text-sm text-slate-500'>
				<Footer/>
			</footer>
		</div>
	);
}
