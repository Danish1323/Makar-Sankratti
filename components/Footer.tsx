export default function Footer() {
    return (
        <footer className="w-full bg-slate-900 text-white py-8 mt-auto z-40 relative">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-center md:text-left">
                    <h3 className="text-lg font-bold text-itm-blue">ITM Skills University</h3>
                    <p className="text-sm text-gray-400">Skills for the Future</p>
                </div>

                <div className="text-center md:text-right text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} ITM Skills University. All rights reserved.</p>
                    <p>Harvest Festival Showcase</p>
                </div>
            </div>
        </footer>
    );
}
