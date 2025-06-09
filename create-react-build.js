#!/usr/bin/env node

import { execSync } from 'child_process';
import { writeFileSync, mkdirSync, existsSync, rmSync, copyFileSync } from 'fs';
import { join } from 'path';

// Clean existing build
if (existsSync('dist')) {
  rmSync('dist', { recursive: true, force: true });
}

mkdirSync('dist', { recursive: true });
mkdirSync('dist/assets', { recursive: true });

// Create the main index.html that loads React
const reactHtml = `<!DOCTYPE html>
<html lang="mk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Digitalis - Веб Дизајн Агенција</title>
    <meta name="description" content="Професионални веб дизајн услуги во Македонија">
    <script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        .fade-in { animation: fadeIn 0.8s ease-in; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .hover\\:scale-105:hover { transform: scale(1.05); }
        .transition-transform { transition: transform 0.3s ease; }
        .transition-shadow { transition: box-shadow 0.3s ease; }
        .group:hover .group-hover\\:shadow-xl { box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
        .group:hover .group-hover\\:scale-105 { transform: scale(1.05); }
    </style>
</head>
<body>
    <div id="root"></div>
    <script>
        const { useState, useEffect } = React;
        const { createRoot } = ReactDOM;

        // Navigation Component
        function Navigation() {
            const [isScrolled, setIsScrolled] = useState(false);

            useEffect(() => {
                const handleScroll = () => setIsScrolled(window.scrollY > 50);
                window.addEventListener('scroll', handleScroll);
                return () => window.removeEventListener('scroll', handleScroll);
            }, []);

            return React.createElement('nav', {
                className: \`fixed top-0 w-full z-50 transition-all duration-300 \${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}\`
            }, 
                React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
                    React.createElement('div', { className: 'flex justify-between items-center py-4' },
                        React.createElement('div', { className: 'text-2xl font-bold text-purple-600' }, 'DIGITALIS'),
                        React.createElement('div', { className: 'hidden md:flex space-x-8' },
                            React.createElement('a', { href: '#home', className: 'text-gray-700 hover:text-purple-600 transition-colors' }, 'Дома'),
                            React.createElement('a', { href: '#services', className: 'text-gray-700 hover:text-purple-600 transition-colors' }, 'Услуги'),
                            React.createElement('a', { href: '#clients', className: 'text-gray-700 hover:text-purple-600 transition-colors' }, 'Клиенти'),
                            React.createElement('a', { href: '#contact', className: 'text-gray-700 hover:text-purple-600 transition-colors' }, 'Контакт')
                        )
                    )
                )
            );
        }

        // Hero Section
        function HeroSection() {
            return React.createElement('section', {
                id: 'home',
                className: 'min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white flex items-center pt-20'
            },
                React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
                    React.createElement('div', { className: 'text-center fade-in' },
                        React.createElement('h1', { className: 'text-5xl md:text-7xl font-bold mb-6' }, 'DIGITALIS'),
                        React.createElement('p', { className: 'text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90' }, 
                            'Креираме дигитални искуства што ги претставуваат вашите вредности и привлекуваат клиенти'
                        ),
                        React.createElement('button', {
                            className: 'bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg',
                            onClick: () => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })
                        }, 'Започнете сега')
                    )
                )
            );
        }

        // Services Section
        function ServicesSection() {
            const services = [
                {
                    title: 'Веб Дизајн',
                    description: 'Модерни и респонзивни веб-сајтови што ги претставуваат вашите вредности',
                    icon: '🎨'
                },
                {
                    title: 'Е-трговија',
                    description: 'Комплетни онлајн продавници со сигурни плаќања и лесно управување',
                    icon: '🛒'
                },
                {
                    title: 'SEO Оптимизација',
                    description: 'Подобрете ги вашите позиции на Google и зголемете ги посетите',
                    icon: '📈'
                }
            ];

            return React.createElement('section', {
                id: 'services',
                className: 'py-20 bg-gray-50'
            },
                React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
                    React.createElement('div', { className: 'text-center mb-16 fade-in' },
                        React.createElement('h2', { className: 'text-4xl md:text-5xl font-bold text-gray-900 mb-4' }, 'Наши услуги'),
                        React.createElement('p', { className: 'text-xl text-gray-600 max-w-2xl mx-auto' }, 
                            'Нудиме комплетни дигитални решенија за вашиот бизнис'
                        )
                    ),
                    React.createElement('div', { className: 'grid md:grid-cols-3 gap-8' },
                        services.map((service, index) => 
                            React.createElement('div', {
                                key: index,
                                className: 'bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow group hover:scale-105 transition-transform'
                            },
                                React.createElement('div', { className: 'text-4xl mb-4' }, service.icon),
                                React.createElement('h3', { className: 'text-2xl font-bold text-gray-900 mb-4' }, service.title),
                                React.createElement('p', { className: 'text-gray-600 leading-relaxed' }, service.description)
                            )
                        )
                    )
                )
            );
        }

        // Clients Section
        function ClientsSection() {
            return React.createElement('section', {
                id: 'clients',
                className: 'py-20 bg-gradient-to-r from-purple-100 to-blue-100'
            },
                React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
                    React.createElement('div', { className: 'text-center mb-12 fade-in' },
                        React.createElement('h2', { className: 'text-4xl md:text-5xl font-bold text-gray-900 mb-4' }, 'Наши клиенти'),
                        React.createElement('p', { className: 'text-xl text-gray-600 max-w-2xl mx-auto' }, 
                            'Веќе соработуваме со успешни компании кои им веруваат на нашите услуги'
                        )
                    ),
                    React.createElement('div', { className: 'grid md:grid-cols-3 gap-12 items-center justify-items-center' },
                        React.createElement('div', { className: 'flex flex-col items-center space-y-4 group hover:scale-105 transition-transform' },
                            React.createElement('div', { className: 'bg-white p-8 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow' },
                                React.createElement('div', { className: 'w-24 h-24 bg-purple-100 rounded-lg flex items-center justify-center text-2xl font-bold text-purple-600' }, 'S')
                            ),
                            React.createElement('div', { className: 'text-center' },
                                React.createElement('h3', { className: 'text-lg font-semibold text-gray-700 mb-1' }, 'STRUCTURAL'),
                                React.createElement('p', { className: 'text-sm text-gray-500' }, 'Архитектурска фирма')
                            )
                        ),
                        React.createElement('div', { className: 'flex flex-col items-center space-y-4 group hover:scale-105 transition-transform' },
                            React.createElement('div', { className: 'bg-white p-8 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow' },
                                React.createElement('div', { className: 'w-32 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xl font-bold text-blue-600' }, 'МЕГАТЕХНА')
                            ),
                            React.createElement('div', { className: 'text-center' },
                                React.createElement('h3', { className: 'text-lg font-semibold text-gray-700 mb-1' }, 'МЕГАТЕХНА'),
                                React.createElement('p', { className: 'text-sm text-gray-500' }, 'Мебелски материјали')
                            )
                        ),
                        React.createElement('div', { className: 'flex flex-col items-center space-y-4 group hover:scale-105 transition-transform' },
                            React.createElement('div', { className: 'bg-white p-8 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow' },
                                React.createElement('div', { className: 'w-24 h-16 bg-green-100 rounded-lg flex items-center justify-center text-lg font-bold text-green-600' }, 'PF')
                            ),
                            React.createElement('div', { className: 'text-center' },
                                React.createElement('h3', { className: 'text-lg font-semibold text-gray-700 mb-1' }, 'PREMIUM'),
                                React.createElement('p', { className: 'text-sm text-gray-500' }, 'Финансиски услуги')
                            )
                        )
                    )
                )
            );
        }

        // Contact Section
        function ContactSection() {
            const [formData, setFormData] = useState({ name: '', email: '', message: '' });

            const handleSubmit = (e) => {
                e.preventDefault();
                alert('Ви благодариме за вашата порака! Ќе ви одговориме наскоро.');
                setFormData({ name: '', email: '', message: '' });
            };

            return React.createElement('section', {
                id: 'contact',
                className: 'py-20 bg-gray-900 text-white'
            },
                React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8' },
                    React.createElement('div', { className: 'text-center mb-16' },
                        React.createElement('h2', { className: 'text-4xl md:text-5xl font-bold mb-4' }, 'Контактирајте не'),
                        React.createElement('p', { className: 'text-xl text-gray-300 max-w-2xl mx-auto' }, 
                            'Готови сме да го реализираме вашиот следен дигитален проект'
                        )
                    ),
                    React.createElement('div', { className: 'max-w-lg mx-auto' },
                        React.createElement('form', { onSubmit: handleSubmit, className: 'space-y-6' },
                            React.createElement('input', {
                                type: 'text',
                                placeholder: 'Вашето име',
                                value: formData.name,
                                onChange: (e) => setFormData({ ...formData, name: e.target.value }),
                                className: 'w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none',
                                required: true
                            }),
                            React.createElement('input', {
                                type: 'email',
                                placeholder: 'Ваш email',
                                value: formData.email,
                                onChange: (e) => setFormData({ ...formData, email: e.target.value }),
                                className: 'w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none',
                                required: true
                            }),
                            React.createElement('textarea', {
                                placeholder: 'Вашата порака',
                                rows: 5,
                                value: formData.message,
                                onChange: (e) => setFormData({ ...formData, message: e.target.value }),
                                className: 'w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none resize-none',
                                required: true
                            }),
                            React.createElement('button', {
                                type: 'submit',
                                className: 'w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors'
                            }, 'Испрати порака')
                        )
                    )
                )
            );
        }

        // Footer
        function Footer() {
            return React.createElement('footer', {
                className: 'bg-gray-800 text-white py-12'
            },
                React.createElement('div', { className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center' },
                    React.createElement('div', { className: 'text-2xl font-bold text-purple-400 mb-4' }, 'DIGITALIS'),
                    React.createElement('p', { className: 'text-gray-300 mb-4' }, 'Професионални веб дизајн услуги во Македонија'),
                    React.createElement('p', { className: 'text-gray-400 text-sm' }, '© 2024 Digitalis. Сите права се задржани.')
                )
            );
        }

        // Main App
        function App() {
            return React.createElement('div', { className: 'min-h-screen' },
                React.createElement(Navigation),
                React.createElement(HeroSection),
                React.createElement(ServicesSection),
                React.createElement(ClientsSection),
                React.createElement(ContactSection),
                React.createElement(Footer)
            );
        }

        // Render the app
        const root = createRoot(document.getElementById('root'));
        root.render(React.createElement(App));
    </script>
</body>
</html>`;

writeFileSync('dist/index.html', reactHtml);

console.log('React application built successfully for deployment!');
console.log('Files created in dist/ directory - ready for static deployment');