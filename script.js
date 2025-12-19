document.addEventListener('DOMContentLoaded', function() {
            // Create floating elements
            const floatingContainer = document.getElementById('floatingElements');
            const symbols = ['{ }', '</>', '()', '[]', '/*', '&&', '||', '=>', '==', '===', '++', '--'];
            
            for (let i = 0; i < 15; i++) {
                const element = document.createElement('div');
                element.className = 'floating-element';
                element.textContent = symbols[Math.floor(Math.random() * symbols.length)];
                element.style.left = `${Math.random() * 100}%`;
                element.style.top = `${Math.random() * 100}%`;
                element.style.fontSize = `${Math.random() * 1 + 1}rem`;
                element.style.opacity = `${Math.random() * 0.1 + 0.05}`;
                element.style.animation = `float ${Math.random() * 30 + 20}s infinite linear`;
                floatingContainer.appendChild(element);
            }
            
            // Animate stats counters
            function animateCounter(elementId, targetValue, suffix = '') {
                const element = document.getElementById(elementId);
                let currentValue = 0;
                const increment = targetValue / 100;
                const interval = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= targetValue) {
                        currentValue = targetValue;
                        clearInterval(interval);
                    }
                    
                    if (elementId === 'progress') {
                        element.textContent = `${Math.floor(currentValue)}${suffix}`;
                    } else {
                        element.textContent = Math.floor(currentValue).toLocaleString() + suffix;
                    }
                }, 20);
            }
            
            // Start counters after text animation
            setTimeout(() => {
                animateCounter('codeLines', 15427);
                animateCounter('features', 23);
                animateCounter('progress', 78, '%');
                
                // Update progress percentage
                const progressPercent = document.getElementById('progressPercent');
                let percent = 0;
                const percentInterval = setInterval(() => {
                    percent += 0.78;
                    if (percent >= 78) {
                        percent = 78;
                        clearInterval(percentInterval);
                    }
                    progressPercent.textContent = `${Math.floor(percent)}%`;
                }, 30);
            }, 3000);
            
            // Blinking cursor animation
            const cursor = document.querySelector('.typing-cursor');
            let cursorVisible = true;
            setInterval(() => {
                cursorVisible = !cursorVisible;
                cursor.style.opacity = cursorVisible ? '1' : '0.3';
            }, 500);
            
            // Interactive tech stack items
            const techItems = document.querySelectorAll('.tech-item');
            techItems.forEach(item => {
                item.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-5px) scale(1.05)';
                    this.style.boxShadow = '0 10px 20px rgba(77, 171, 247, 0.3)';
                });
                
                item.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0) scale(1)';
                    this.style.boxShadow = 'none';
                });
            });
            
            // Simulate "live" code changes by randomly updating one stat
            setInterval(() => {
                const codeLinesElement = document.getElementById('codeLines');
                let currentLines = parseInt(codeLinesElement.textContent.replace(',', ''));
                const newLines = currentLines + Math.floor(Math.random() * 10);
                codeLinesElement.textContent = newLines.toLocaleString();
            }, 3000);
        });