import { Link } from 'react-router-dom';
import { contactInfo } from '@/lib/data';

const Footer = () => {
    return (
        <footer className="w-full bg-[#020617] border-t border-gray-800 pt-12 px-6">
            <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto">

                <div>
                    <h3 className="text-white font-bold text-lg mb-4">EchoBrains</h3>
                    <p className="text-gray-400 text-sm mb-4">
                        
                    </p>
                    <div className="text-gray-400 text-sm space-y-2">
                        <p>{contactInfo.address.line1}</p>
                        <p>{contactInfo.address.line2}</p>
                        <p>{contactInfo.address.city}</p>
                        <p>{contactInfo.address.Landmark}</p>
                    </div>
                </div>

                <div>
                    <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><Link to="/" className="hover:text-white transition">Home</Link></li>
                        <li><Link to="/about-us" className="hover:text-white transition">About Us</Link></li>
                        <li><Link to="/placement" className="hover:text-white transition">Placements</Link></li>
                        <li><Link to="/testimonials" className="hover:text-white transition">Testimonials</Link></li>
                        <li><Link to="/faqs" className="hover:text-white transition">FAQs</Link></li>
                        {/* <li><Link to="/careers" className="hover:text-white transition">Careers</Link></li> */}
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-semibold mb-4">Our Courses</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li><Link to="/courses/java-fullstack" className="hover:text-white transition">Full Stack Java</Link></li>
                        <li><Link to="/courses/fullstack-python" className="hover:text-white transition">Full Stack Python</Link></li>
                        <li><Link to="/courses/data-science-aiml" className="hover:text-white transition">Data Science & AI/ML</Link></li>
                        <li><Link to="/courses/embedded-systems" className="hover:text-white transition">Embedded Systems</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-semibold mb-4">Contact Us</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                        <li>
                            <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition">
                                {contactInfo.email}
                            </a>
                        </li>
                        <li>
                            <a href={`tel:${contactInfo.phone}`} className="hover:text-white transition">
                                {contactInfo.phone}
                            </a>
                        </li>
                        <li><Link to="/contact" className="hover:text-white transition">Contact Form</Link></li>
                    </ul>
                </div>

            </div>

            <div className="border-t border-gray-800 pt-6 text-center text-gray-400 text-sm flex justify-between">
                <p>&copy; {new Date().getFullYear()} EchoBrains. All rights reserved.</p>
                <div className="flex items-center justify-center">
                    <Link to="/privacy-policy" className="hover:text-white transition">
                        Privacy Policy
                    </Link>
                    <span className="mx-2">|</span>
                    <Link to="/terms-and-conditions" className="hover:text-white transition">
                        Terms & Conditions
                    </Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
