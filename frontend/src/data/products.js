import samsungBook3 from '../images/Samsung Galaxy Book3.jpg';
import samsungBookPro from '../images/Samsung Galaxy Book Pro.jpg';
import samsungBookUltra from '../images/Samsung Galaxy Book ultra.jpg';
import macAirM1 from '../images/Apple Macbook Air M1.jpg';
import macPro14 from '../images/Apple MacBook Pro 14.jpg';
import macPro16 from '../images/Apple MaCbook Pro 16.jpg';
import dellXps13 from '../images/Dell XPS 13.jpg';
import dellInspiron15 from '../images/Dell Inspiron 15.jpg';
import dellAlienwareM15 from '../images/Dell Alienware m15.jpg';
import lenovoThinkpadX1 from '../images/Lenovo Thinkpad X1.jpg';
import lenovoIdeapad3 from '../images/Lenovo IdeaPad 3.jpg';
import lenovoLegion5 from '../images/Lenovo Legion 5.jpg';

export const products = [
    // Samsung
    { 
        id: 1, 
        brand: 'Samsung', 
        model: 'Galaxy Book 3', 
        price: 999, 
        image: samsungBook3,
        specs: {
            processor: 'Intel Core i7 13th Gen',
            ram: '16GB DDR5',
            storage: '512GB NVMe SSD',
            display: '15.6" FHD AMOLED',
            battery: '54Wh',
            os: 'Windows 11 Home'
        }
    },
    { 
        id: 2, 
        brand: 'Samsung', 
        model: 'Galaxy Book Pro', 
        price: 1199, 
        image: samsungBookPro,
        specs: {
            processor: 'Intel Core i7 1360P',
            ram: '16GB LPDDR5',
            storage: '1TB NVMe SSD',
            display: '14" 3K AMOLED',
            battery: '63Wh',
            os: 'Windows 11 Home'
        }
    },
    { 
        id: 3, 
        brand: 'Samsung', 
        model: 'Galaxy Book Ultra', 
        price: 1499, 
        image: samsungBookUltra,
        specs: {
            processor: 'Intel Core i9 13900H',
            ram: '32GB LPDDR5',
            storage: '1TB NVMe SSD',
            display: '16" 3K Dynamic AMOLED 2X',
            battery: '76Wh',
            os: 'Windows 11 Pro'
        }
    },
    
    // Apple
    { 
        id: 4, 
        brand: 'Apple', 
        model: 'MacBook Air M1', 
        price: 899, 
        image: macAirM1,
        specs: {
            processor: 'Apple M1 Chip',
            ram: '8GB Unified Memory',
            storage: '256GB SSD',
            display: '13.3" Retina Display',
            battery: 'Up to 18 hours',
            os: 'macOS'
        }
    },
    { 
        id: 5, 
        brand: 'Apple', 
        model: 'MacBook Pro 14', 
        price: 1999, 
        image: macPro14,
        specs: {
            processor: 'Apple M3 Pro',
            ram: '18GB Unified Memory',
            storage: '512GB SSD',
            display: '14.2" Liquid Retina XDR',
            battery: 'Up to 22 hours',
            os: 'macOS Sonoma'
        }
    },
    { 
        id: 6, 
        brand: 'Apple', 
        model: 'MacBook Pro 16', 
        price: 2499, 
        image: macPro16,
        specs: {
            processor: 'Apple M3 Max',
            ram: '36GB Unified Memory',
            storage: '1TB SSD',
            display: '16.2" Liquid Retina XDR',
            battery: 'Up to 22 hours',
            os: 'macOS Sonoma'
        }
    },

    // Dell
    { 
        id: 7, 
        brand: 'Dell', 
        model: 'XPS 13', 
        price: 1099, 
        image: dellXps13,
        specs: {
            processor: 'Intel Core i7 12th Gen',
            ram: '16GB LPDDR5',
            storage: '512GB SSD',
            display: '13.4" FHD+ InfinityEdge',
            battery: '51Wh',
            os: 'Windows 11 Home'
        }
    },
    { 
        id: 8, 
        brand: 'Dell', 
        model: 'Inspiron 15', 
        price: 699, 
        image: dellInspiron15,
        specs: {
            processor: 'Intel Core i5 1235U',
            ram: '8GB DDR4',
            storage: '256GB SSD',
            display: '15.6" FHD Anti-glare',
            battery: '41Wh',
            os: 'Windows 11 Home'
        }
    },
    { 
        id: 9, 
        brand: 'Dell', 
        model: 'Alienware m15', 
        price: 1799, 
        image: dellAlienwareM15,
        specs: {
            processor: 'AMD Ryzen 9 6900HX',
            ram: '32GB DDR5',
            storage: '1TB SSD',
            display: '15.6" QHD 240Hz',
            battery: '86Wh',
            os: 'Windows 11 Home'
        }
    },

    // Lenovo
    { 
        id: 10, 
        brand: 'Lenovo', 
        model: 'ThinkPad X1', 
        price: 1399, 
        image: lenovoThinkpadX1,
        specs: {
            processor: 'Intel Core i7 vPro',
            ram: '16GB LPDDR5',
            storage: '512GB SSD',
            display: '14" WUXGA Low Power',
            battery: '57Wh',
            os: 'Windows 11 Pro'
        }
    },
    { 
        id: 11, 
        brand: 'Lenovo', 
        model: 'IdeaPad 3', 
        price: 499, 
        image: lenovoIdeapad3,
        specs: {
            processor: 'Intel Core i3 1115G4',
            ram: '8GB DDR4',
            storage: '256GB SSD',
            display: '15.6" FHD Touch',
            battery: '35Wh',
            os: 'Windows 11 Home in S mode'
        }
    },
    { 
        id: 12, 
        brand: 'Lenovo', 
        model: 'Legion 5', 
        price: 1299, 
        image: lenovoLegion5,
        specs: {
            processor: 'AMD Ryzen 7 5800H',
            ram: '16GB DDR4',
            storage: '512GB SSD',
            display: '15.6" FHD 165Hz',
            battery: '60Wh',
            os: 'Windows 11 Home'
        }
    },
        
];
