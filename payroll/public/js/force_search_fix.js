/* Force Search Bar Contrast - Aggressive JS Fix */

$(document).ready(function() {
    function enforceSearchVisibility() {
        // Target Standard Frappe Navbar Search
        var searchInput = $('.navbar .search-bar input');
        
        if (searchInput.length > 0) {
            // Force Inline Styles to beat ANY CSS
            searchInput.css({
                'color': '#000000',
                'background-color': '#ffffff',
                'opacity': '1',
                'box-shadow': 'none'
            });
            
            // Force Placeholder Color if possible via class helper (optional)
            // But main focus is typed text
        }
    }

    // Run on load
    enforceSearchVisibility();

    // Run on focus (in case Frappe clears styles)
    $(document).on('focus', '.navbar .search-bar input', function() {
        $(this).css({
            'color': '#000000 !important',
            'background-color': '#ffffff !important',
            'opacity': '1 !important'
        });
        // Native properties for good measure
        this.style.setProperty('color', '#000000', 'important');
        this.style.setProperty('background-color', '#ffffff', 'important');
        this.style.setProperty('-webkit-text-fill-color', '#000000', 'important');
    });

    // Run continuously to catch re-renders
    setInterval(enforceSearchVisibility, 1000);
});
