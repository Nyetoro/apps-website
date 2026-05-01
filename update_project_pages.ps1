$projectPages = 2..30

foreach ($num in $projectPages) {
    $filePath = "c:\Users\TOSHIBA\Desktop\apps website\pages\project-$num.html"
    
    if (Test-Path $filePath) {
        Write-Host "Updating project-$num.html"
        
        # Read the file content
        $content = Get-Content $filePath -Raw
        
        # Update navbar to include theme toggle
        $navbarPattern = '(\s*<ul class="navbar-nav ms-auto">[\s\S]*?</ul>\s*</div>)'
        $navbarReplacement = @'
                <ul class="navbar-nav ms-auto">
                    <li class="nav-item"><a class="nav-link" href="../index.html#home">Home</a></li>
                    <li class="nav-item"><a class="nav-link" href="../index.html#projects">Projects</a></li>
                    <li class="nav-item"><a class="nav-link" href="../index.html#skills">Skills</a></li>
                    <li class="nav-item"><a class="nav-link" href="../index.html#contact">Contact</a></li>
                </ul>
                <button id="themeToggle" class="theme-toggle ms-3" title="Toggle Dark Mode">
                    <i class="bi bi-moon-fill"></i>
                </button>
            </div>
'@
        $content = $content -replace $navbarPattern, $navbarReplacement
        
        # Update project-hero background
        $content = $content -replace 'background: linear-gradient\(135deg, #[0-9a-fA-F]{6} 0%, #[0-9a-fA-F]{6} 100%\);', 'background: var(--hero-bg);'
        
        # Update project-image shadow
        $content = $content -replace 'box-shadow: 0 10px 40px rgba\(0, 0, 0, 0\.2\);', 'box-shadow: 0 10px 40px var(--shadow-color);'
        
        # Update project-section styles
        $content = $content -replace 'background: white;', 'background: var(--card-bg);'
        $content = $content -replace 'box-shadow: 0 5px 20px rgba\(0, 0, 0, 0\.08\);', 'box-shadow: 0 5px 20px var(--shadow-color);'
        
        # Update footer background
        $content = $content -replace 'background: #[0-9a-fA-F]{6};', 'background: var(--footer-bg);'
        
        # Add theme toggle JavaScript
        $scriptPattern = '(<!-- Scripts -->[\s\S]*?<script>[\s\S]*?)document\.addEventListener\('
        $themeScript = @'
// ===== Dark Mode Toggle =====
        function initThemeToggle() {
            const themeToggle = document.getElementById('themeToggle');
            const themeIcon = themeToggle.querySelector('i');
            
            // Check for saved theme preference or default to light mode
            const currentTheme = localStorage.getItem('theme') || 'light';
            document.documentElement.setAttribute('data-theme', currentTheme);
            
            // Update icon based on current theme
            updateThemeIcon(currentTheme, themeIcon);
            
            // Toggle theme on button click
            themeToggle.addEventListener('click', function() {
                const currentTheme = document.documentElement.getAttribute('data-theme');
                const newTheme = currentTheme === 'light' ? 'dark' : 'light';
                
                document.documentElement.setAttribute('data-theme', newTheme);
                localStorage.setItem('theme', newTheme);
                updateThemeIcon(newTheme, themeIcon);
                
                // Add a subtle animation to the toggle button
                this.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
        }

        function updateThemeIcon(theme, iconElement) {
            if (theme === 'dark') {
                iconElement.className = 'bi bi-sun-fill';
            } else {
                iconElement.className = 'bi bi-moon-fill';
            }
        }

        // Add animations on scroll
        document.addEventListener('
'@
        $content = $content -replace $scriptPattern, "`$1// Initialize theme toggle`n            initThemeToggle();`n            `n            document.addEventListener("
        
        # Save the updated file
        $content | Set-Content $filePath -Encoding UTF8
        Write-Host "Updated project-$num.html successfully"
    } else {
        Write-Host "File project-$num.html not found"
    }
}

Write-Host "All project pages updated with dark mode support!"