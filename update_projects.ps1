$projects = @(
    @{Number="9"; Title="Currency Converter"; Description="Real-time currency conversion with exchange rate API integration"; Image="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=600&q=80"},
    @{Number="10"; Title="Stopwatch & Timer"; Description="Multi-functional timing application with lap tracking and alarms"; Image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"},
    @{Number="11"; Title="Drawing App"; Description="Canvas-based drawing application with multiple tools and effects"; Image="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=600&q=80"},
    @{Number="12"; Title="Image Gallery"; Description="Responsive image gallery with lightbox and filtering capabilities"; Image="https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=600&q=80"},
    @{Number="13"; Title="Quiz Application"; Description="Interactive quiz platform with scoring and progress tracking"; Image="https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?auto=format&fit=crop&w=600&q=80"},
    @{Number="14"; Title="Movie Search"; Description="Movie database search with ratings and detailed information"; Image="https://images.unsplash.com/photo-1489599735734-79b4dfe3b22a?auto=format&fit=crop&w=600&q=80"},
    @{Number="15"; Title="Recipe Finder"; Description="Recipe search and filtering with ingredient-based recommendations"; Image="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80"},
    @{Number="16"; Title="Pomodoro Timer"; Description="Productivity timer with customizable work and break intervals"; Image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"},
    @{Number="17"; Title="URL Shortener"; Description="Custom URL shortening service with analytics and management"; Image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"},
    @{Number="18"; Title="Markdown Preview"; Description="Live markdown editor with instant preview and export options"; Image="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=600&q=80"},
    @{Number="19"; Title="Code Snippets"; Description="Code snippet manager with syntax highlighting and organization"; Image="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80"},
    @{Number="20"; Title="Chat Application"; Description="Real-time messaging platform with user authentication"; Image="https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&w=600&q=80"},
    @{Number="21"; Title="E-Learning Platform"; Description="Online learning management system with courses and progress"; Image="https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=80"},
    @{Number="22"; Title="Blog CMS"; Description="Content management system for blogging with rich text editor"; Image="https://images.unsplash.com/photo-1486312338219-ce68e2c6b827?auto=format&fit=crop&w=600&q=80"},
    @{Number="23"; Title="Social Media Dashboard"; Description="Multi-platform social media analytics and management"; Image="https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=600&q=80"},
    @{Number="24"; Title="Music Player"; Description="Web-based music player with playlist management"; Image="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80"},
    @{Number="25"; Title="Video Streaming"; Description="Video streaming platform with upload and playback"; Image="https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=600&q=80"},
    @{Number="26"; Title="Gaming Platform"; Description="Collection of mini-games with scoring and leaderboards"; Image="https://images.unsplash.com/photo-1556438064-2d7646166914?auto=format&fit=crop&w=600&q=80"},
    @{Number="27"; Title="Real Estate Portal"; Description="Property listing platform with search and filtering"; Image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80"},
    @{Number="28"; Title="Job Portal"; Description="Job board platform with application tracking"; Image="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?auto=format&fit=crop&w=600&q=80"},
    @{Number="29"; Title="Travel Booking"; Description="Travel planning and booking system"; Image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80"},
    @{Number="30"; Title="Portfolio Site"; Description="Another portfolio showcase with different design approach"; Image="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=600&q=80"}
)

foreach ($project in $projects) {
    $filePath = "c:\Users\TOSHIBA\Desktop\apps website\pages\project-$($project.Number).html"
    
    # Update title
    $content = Get-Content $filePath -Raw
    $content = $content -replace '<title>Password Generator - Project Details</title>', "<title>$($project.Title) - Project Details</title>"
    
    # Update hero section
    $heroPattern = '(?s)<div class="col-lg-6">\s*<h1 class="display-5 fw-bold mb-3">Password Generator</h1>\s*<p class="lead mb-4">.*?</p>\s*<div class="d-flex gap-3">.*?</div>\s*</div>\s*<div class="col-lg-6">\s*<img src=".*?" alt="Password Generator Project" class="img-fluid">\s*</div>'
    $heroReplacement = @"
                <div class="col-lg-6">
                    <h1 class="display-5 fw-bold mb-3">$($project.Title)</h1>
                    <p class="lead mb-4">$($project.Description)</p>
                    <div class="d-flex gap-3">
                        <a href="#" class="btn btn-light btn-lg">View Live Demo</a>
                        <a href="https://github.com" target="_blank" class="btn btn-outline-light btn-lg">GitHub Repo</a>
                    </div>
                </div>
                <div class="col-lg-6">
                    <img src="$($project.Image)" alt="$($project.Title) Project" class="img-fluid">
                </div>
"@
    $content = $content -replace $heroPattern, $heroReplacement
    
    # Save the file
    $content | Set-Content $filePath -Encoding UTF8
    Write-Host "Updated project-$($project.Number).html"
}

Write-Host "All project pages updated successfully!"