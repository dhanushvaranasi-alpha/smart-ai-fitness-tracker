import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function useHtmlNavigation() {
    const navigate = useNavigate();

    useEffect(() => {
        const handleLinkClick = (e) => {
            // Find the closest anchor tag
            const anchor = e.target.closest('a');
            
            if (anchor && anchor.hasAttribute('href')) {
                const href = anchor.getAttribute('href');
                
                // If it's a local route, prevent default and use React Router
                if (href.startsWith('/')) {
                    e.preventDefault();
                    navigate(href);
                }
            }
        };

        // Attach to the document to catch all bubbled click events
        document.addEventListener('click', handleLinkClick);

        return () => {
            document.removeEventListener('click', handleLinkClick);
        };
    }, [navigate]);
}
