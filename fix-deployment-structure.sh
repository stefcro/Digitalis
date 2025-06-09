#!/bin/bash

echo "Fixing deployment structure..."

# Create a basic deployment-ready structure
mkdir -p dist

# Create a minimal index.html for immediate deployment
cat > dist/index.html << 'EOF'
<!DOCTYPE html>
<html lang="mk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Digitalis - Веб Дизајн Агенција</title>
    <meta name="description" content="Професионални веб дизајн услуги во Македонија. Креираме модерни веб-сајтови што ги претставуваат вашите вредности.">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; display: flex; align-items: center; justify-content: center; }
        .container { max-width: 1200px; margin: 0 auto; padding: 2rem; text-align: center; background: rgba(255,255,255,0.95); border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); }
        .hero { margin-bottom: 3rem; }
        .hero h1 { font-size: 3rem; margin-bottom: 1rem; color: #2d3748; font-weight: bold; }
        .hero p { font-size: 1.25rem; color: #4a5568; margin-bottom: 2rem; }
        .services { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin: 3rem 0; }
        .service { padding: 2rem; background: white; border-radius: 15px; box-shadow: 0 10px 20px rgba(0,0,0,0.1); transition: transform 0.3s; }
        .service:hover { transform: translateY(-5px); }
        .service h3 { color: #667eea; margin-bottom: 1rem; font-size: 1.5rem; }
        .contact { margin-top: 3rem; padding: 2rem; background: #f7fafc; border-radius: 15px; }
        .contact h2 { color: #2d3748; margin-bottom: 1rem; }
        .contact p { color: #4a5568; }
        @media (max-width: 768px) { .hero h1 { font-size: 2rem; } .services { grid-template-columns: 1fr; } }
    </style>
</head>
<body>
    <div class="container">
        <div class="hero">
            <h1>DIGITALIS</h1>
            <p>Професионални веб дизајн услуги во Македонија</p>
        </div>
        
        <div class="services">
            <div class="service">
                <h3>Веб Дизајн</h3>
                <p>Креираме модерни и респонзивни веб-сајтови што ги претставуваат вашите вредности и привлекуваат клиенти.</p>
            </div>
            
            <div class="service">
                <h3>Е-трговија</h3>
                <p>Развиваме комплетни онлајн продавници со сигурни плаќања и лесно управување со производите.</p>
            </div>
            
            <div class="service">
                <h3>SEO Оптимизација</h3>
                <p>Ги подобруваме вашите позиции на Google и ги зголемуваме органските посети на вашиот сајт.</p>
            </div>
        </div>
        
        <div class="contact">
            <h2>Контактирајте не</h2>
            <p>Готови сме да го реализираме вашиот следен дигитален проект</p>
            <p><strong>Email:</strong> info@digitalis.mk | <strong>Телефон:</strong> +389 XX XXX XXX</p>
        </div>
    </div>
</body>
</html>
EOF

echo "Deployment structure created successfully!"
echo "Files ready for static deployment:"
ls -la dist/