/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { Search, MapPin, Bath, Bed, Heart, User, LogOut, Home, Star, ArrowLeft, ShoppingCart, Calendar, Wifi, Car, Dumbbell, Waves, Shield, Coffee, Users, Check, X } from 'lucide-react';

// Dummy data for properties with more details
const dummyProperties = [
  {
    id: 1,
    title: "Modern Studio Apartment",
    location: "Manhattan, New York",
    fullAddress: "123 Broadway, Manhattan, NY 10001",
    price: 2500,
    bedrooms: 0,
    bathrooms: 1,
    area: 450,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop"
    ],
    rating: 4.8,
    reviews: 24,
    amenities: ["WiFi", "AC", "Kitchen", "Elevator", "Doorman", "Laundry"],
    type: "Studio",
    description: "Beautiful modern studio apartment in the heart of Manhattan. Perfect for young professionals. Features modern appliances, high-speed internet, and 24/7 doorman service.",
    landlord: {
      name: "John Property Co.",
      phone: "+1 (555) 123-4567",
      email: "contact@johnproperty.com",
      rating: 4.7
    },
    availableFrom: "2024-09-01",
    leaseTerm: "12 months minimum",
    deposit: 2500,
    petPolicy: "No pets allowed",
    parking: "Street parking available"
  },
  {
    id: 2,
    title: "Cozy 2-Bedroom Flat",
    location: "Brooklyn, New York",
    fullAddress: "456 Oak Street, Brooklyn, NY 11201",
    price: 3200,
    bedrooms: 2,
    bathrooms: 2,
    area: 850,
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&h=400&fit=crop"
    ],
    rating: 4.6,
    reviews: 18,
    amenities: ["Parking", "Gym", "Pool", "WiFi", "AC", "Balcony"],
    type: "Apartment",
    description: "Spacious 2-bedroom apartment with modern amenities. Located in a quiet neighborhood with easy access to public transportation. Features include a private balcony and in-unit laundry.",
    landlord: {
      name: "Brooklyn Homes LLC",
      phone: "+1 (555) 987-6543",
      email: "info@brooklynhomes.com",
      rating: 4.5
    },
    availableFrom: "2024-08-15",
    leaseTerm: "6-12 months",
    deposit: 3200,
    petPolicy: "Pets allowed with $200 deposit",
    parking: "1 assigned parking spot included"
  },
  {
    id: 3,
    title: "Luxury Penthouse",
    location: "Upper East Side, New York",
    fullAddress: "789 Park Avenue, Upper East Side, NY 10021",
    price: 8500,
    bedrooms: 3,
    bathrooms: 3,
    area: 1800,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop"
    ],
    rating: 4.9,
    reviews: 12,
    amenities: ["Terrace", "Concierge", "Elevator", "Gym", "Pool", "Valet", "WiFi", "AC"],
    type: "Penthouse",
    description: "Luxurious penthouse with stunning city views. Features include a private terrace, premium appliances, and access to building amenities including concierge service and rooftop pool.",
    landlord: {
      name: "Elite Properties NYC",
      phone: "+1 (555) 456-7890",
      email: "luxury@eliteproperties.com",
      rating: 4.9
    },
    availableFrom: "2024-10-01",
    leaseTerm: "12 months minimum",
    deposit: 17000,
    petPolicy: "Small pets allowed with approval",
    parking: "Valet parking included"
  },
  {
    id: 4,
    title: "Charming 1-Bedroom",
    location: "Queens, New York",
    fullAddress: "321 Elm Street, Queens, NY 11375",
    price: 1800,
    bedrooms: 1,
    bathrooms: 1,
    area: 600,
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop"
    ],
    rating: 4.4,
    reviews: 31,
    amenities: ["Pet-friendly", "Laundry", "WiFi", "Garden", "Parking"],
    type: "Apartment",
    description: "Charming 1-bedroom apartment in a quiet Queens neighborhood. Perfect for couples or single professionals. Features include hardwood floors, updated kitchen, and access to a shared garden.",
    landlord: {
      name: "Queens Residential",
      phone: "+1 (555) 234-5678",
      email: "rent@queensresidential.com",
      rating: 4.3
    },
    availableFrom: "2024-08-20",
    leaseTerm: "Flexible lease terms",
    deposit: 1800,
    petPolicy: "Pet-friendly building",
    parking: "Street parking"
  },
  {
    id: 5,
    title: "Spacious Family Home",
    location: "Staten Island, New York",
    fullAddress: "654 Maple Drive, Staten Island, NY 10314",
    price: 4200,
    bedrooms: 4,
    bathrooms: 3,
    area: 2200,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop"
    ],
    rating: 4.7,
    reviews: 9,
    amenities: ["Garden", "Garage", "Fireplace", "Basement", "WiFi", "AC"],
    type: "House",
    description: "Beautiful family home with spacious rooms and a large backyard. Perfect for families with children. Features include a two-car garage, finished basement, and quiet neighborhood setting.",
    landlord: {
      name: "Island Family Homes",
      phone: "+1 (555) 345-6789",
      email: "family@islandhomes.com",
      rating: 4.6
    },
    availableFrom: "2024-09-15",
    leaseTerm: "12+ months preferred",
    deposit: 4200,
    petPolicy: "Large pets welcome",
    parking: "2-car garage included"
  },
  {
    id: 6,
    title: "Downtown Loft",
    location: "SoHo, New York",
    fullAddress: "987 Spring Street, SoHo, NY 10012",
    price: 5500,
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    images: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop"
    ],
    rating: 4.5,
    reviews: 15,
    amenities: ["High Ceilings", "Exposed Brick", "Skylights", "WiFi", "AC", "Elevator"],
    type: "Loft",
    description: "Stunning downtown loft with original architectural details. Features exposed brick walls, soaring ceilings, and large skylights. Located in the heart of SoHo's art and shopping district.",
    landlord: {
      name: "SoHo Loft Co.",
      phone: "+1 (555) 567-8901",
      email: "lofts@soholoft.com",
      rating: 4.4
    },
    availableFrom: "2024-08-30",
    leaseTerm: "6-24 months",
    deposit: 5500,
    petPolicy: "Case-by-case basis",
    parking: "Nearby garage available"
  }
];

// Dummy users for login
const dummyUsers = [
  { email: "atik@gmail.com", password: "atik123", name: "Atik" },
  { email: "john@example.com", password: "password", name: "John Doe" },
  { email: "jane@example.com", password: "password", name: "Jane Smith" },
];

const FlatFinder = () => {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [currentView, setCurrentView] = useState('home'); // 'home', 'details', 'cart'
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [properties, setProperties] = useState(dummyProperties);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedType, setSelectedType] = useState('all');

  // Login form state
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    // Check if user is logged in (simple session simulation)
    const savedUser = JSON.parse(localStorage.getItem('flatfinder-user') || 'null');
    const savedCart = JSON.parse(localStorage.getItem('flatfinder-cart') || '[]');
    const savedFavorites = JSON.parse(localStorage.getItem('flatfinder-favorites') || '[]');
    
    if (savedUser) {
      setUser(savedUser);
      setCart(savedCart);
      setFavorites(savedFavorites);
    }
  }, []);

  const handleLogin = () => {
    setLoginError('');
    
    if (!loginData.email || !loginData.password) {
      setLoginError('Please fill in all fields');
      return;
    }
    
    const foundUser = dummyUsers.find(
      u => u.email === loginData.email && u.password === loginData.password
    );
    
    if (foundUser) {
      const userSession = { email: foundUser.email, name: foundUser.name };
      setUser(userSession);
      localStorage.setItem('flatfinder-user', JSON.stringify(userSession));
      setShowLogin(false);
      setLoginData({ email: '', password: '' });
    } else {
      setLoginError('Invalid email or password');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    setFavorites([]);
    setCurrentView('home');
    localStorage.removeItem('flatfinder-user');
    localStorage.removeItem('flatfinder-cart');
    localStorage.removeItem('flatfinder-favorites');
  };

  const toggleFavorite = (propertyId) => {
    const newFavorites = favorites.includes(propertyId) 
      ? favorites.filter(id => id !== propertyId)
      : [...favorites, propertyId];
    
    setFavorites(newFavorites);
    localStorage.setItem('flatfinder-favorites', JSON.stringify(newFavorites));
  };

  const addToCart = (property) => {
    if (!user) {
      setShowLogin(true);
      return;
    }
    
    // Check if property is already in cart
    if (cart.some(item => item.id === property.id)) {
      return;
    }
    
    const cartItem = {
      id: property.id,
      title: property.title,
      price: property.price,
      location: property.location,
      image: property.images[0],
      addedAt: new Date().toISOString()
    };
    
    const newCart = [...cart, cartItem];
    setCart(newCart);
    localStorage.setItem('flatfinder-cart', JSON.stringify(newCart));
    
    // Show success message (optional)
    console.log('Property added to cart successfully!');
  };

  const removeFromCart = (propertyId) => {
    const newCart = cart.filter(item => item.id !== propertyId);
    setCart(newCart);
    localStorage.setItem('flatfinder-cart', JSON.stringify(newCart));
  };

  const viewPropertyDetails = (property) => {
    setSelectedProperty(property);
    setSelectedImageIndex(0);
    setCurrentView('details');
  };

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = property.price >= priceRange[0] && property.price <= priceRange[1];
    const matchesType = selectedType === 'all' || property.type.toLowerCase() === selectedType.toLowerCase();
    
    return matchesSearch && matchesPrice && matchesType;
  });

  const PropertyCard = ({ property }) => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img 
          src={property.images[0]} 
          alt={property.title}
          className="w-full h-48 object-cover cursor-pointer"
          onClick={() => viewPropertyDetails(property)}
        />
        {user && (
          <button
            onClick={() => toggleFavorite(property.id)}
            className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors"
          >
            <Heart 
              className={`w-5 h-5 ${favorites.includes(property.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
            />
          </button>
        )}
        <div className="absolute bottom-3 left-3 bg-black bg-opacity-60 text-white px-2 py-1 rounded text-sm">
          {property.type}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 
            className="font-semibold text-lg text-gray-800 cursor-pointer hover:text-blue-600 transition-colors"
            onClick={() => viewPropertyDetails(property)}
          >
            {property.title}
          </h3>
          <div className="flex items-center text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm text-gray-600 ml-1">{property.rating}</span>
          </div>
        </div>
        
        <div className="flex items-center text-gray-600 mb-2">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>
        
        <div className="flex items-center gap-4 mb-3">
          <div className="flex items-center text-gray-600">
            <Bed className="w-4 h-4 mr-1" />
            <span className="text-sm">{property.bedrooms === 0 ? 'Studio' : `${property.bedrooms} bed`}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Bath className="w-4 h-4 mr-1" />
            <span className="text-sm">{property.bathrooms} bath</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {property.amenities.slice(0, 3).map((amenity, index) => (
            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
              {amenity}
            </span>
          ))}
        </div>
        
        {!user && (
          <div className="mb-3 p-2 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
            <p className="text-yellow-800 text-xs">Sign in to add to cart and save favorites</p>
          </div>
        )}
        
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">
            ${property.price.toLocaleString()}<span className="text-sm text-gray-500">/month</span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => viewPropertyDetails(property)}
              className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              View Details
            </button>
            {user && (
              cart.some(item => item.id === property.id) ? (
                <button
                  onClick={() => removeFromCart(property.id)}
                  className="bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm flex items-center"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => addToCart(property)}
                  className="bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm flex items-center"
                >
                  <ShoppingCart className="w-4 h-4" />
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const PropertyDetails = ({ property }) => {
    const isInCart = cart.some(item => item.id === property.id);
    
    const getAmenityIcon = (amenity) => {
      const icons = {
        'WiFi': Wifi,
        'Parking': Car,
        'Gym': Dumbbell,
        'Pool': Waves,
        'AC': Car,
        'Elevator': Users,
        'Doorman': Shield,
        'Kitchen': Coffee,
        'Laundry': Users,
        'Garden': Users,
        'Garage': Car,
        'Fireplace': Users,
        'Terrace': Users,
        'Concierge': Shield,
        'Valet': Shield
      };
      const IconComponent = icons[amenity] || Check;
      return <IconComponent className="w-4 h-4" />;
    };

    return (
      <div className="max-w-6xl mx-auto">
        {/* Header with back button */}
        <div className="flex items-center mb-6">
          <button
            onClick={() => setCurrentView('home')}
            className="flex items-center text-gray-600 hover:text-gray-800 mr-4"
          >
            <ArrowLeft className="w-5 h-5 mr-1" />
            Back to listings
          </button>
          <h1 className="text-3xl font-bold text-gray-800">{property.title}</h1>
        </div>

        {/* Image gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="lg:col-span-2">
            <img
              src={property.images[selectedImageIndex]}
              alt={property.title}
              className="w-full h-96 object-cover rounded-xl"
            />
            <div className="flex gap-2 mt-4">
              {property.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${property.title} ${index + 1}`}
                  className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 ${
                    selectedImageIndex === index ? 'border-blue-500' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedImageIndex(index)}
                />
              ))}
            </div>
          </div>
          
          {/* Property info card */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  ${property.price.toLocaleString()}<span className="text-lg text-gray-500">/month</span>
                </div>
                <div className="flex items-center text-yellow-500 mb-2">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="text-gray-600 ml-1">{property.rating} ({property.reviews} reviews)</span>
                </div>
              </div>
              {user && (
                <button
                  onClick={() => toggleFavorite(property.id)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <Heart 
                    className={`w-6 h-6 ${favorites.includes(property.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
                  />
                </button>
              )}
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center text-gray-600">
                <MapPin className="w-5 h-5 mr-2" />
                <span>{property.fullAddress}</span>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <Bed className="w-5 h-5 mx-auto mb-1 text-gray-600" />
                  <div className="text-sm text-gray-600">
                    {property.bedrooms === 0 ? 'Studio' : `${property.bedrooms} Beds`}
                  </div>
                </div>
                <div>
                  <Bath className="w-5 h-5 mx-auto mb-1 text-gray-600" />
                  <div className="text-sm text-gray-600">{property.bathrooms} Baths</div>
                </div>
                <div>
                  <Home className="w-5 h-5 mx-auto mb-1 text-gray-600" />
                  <div className="text-sm text-gray-600">{property.area} sqft</div>
                </div>
              </div>
            </div>
            
            {user && (
              <div className="space-y-3">
                {isInCart ? (
                  <button
                    onClick={() => removeFromCart(property.id)}
                    className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center"
                  >
                    <X className="w-5 h-5 mr-2" />
                    Remove from Cart
                  </button>
                ) : (
                  <button
                    onClick={() => addToCart(property)}
                    className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Cart
                  </button>
                )}
                
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule Viewing
                </button>
              </div>
            )}
            
            {!user && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                <p className="text-yellow-800 text-sm mb-3">
                  Please sign in to add properties to cart or schedule viewings
                </p>
                <button
                  onClick={() => setShowLogin(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  Sign In
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Property details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Description and details */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">{property.description}</p>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-3">Property Details</h3>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>Property Type:</span>
                  <span className="font-medium">{property.type}</span>
                </div>
                <div className="flex justify-between">
                  <span>Available From:</span>
                  <span className="font-medium">{property.availableFrom}</span>
                </div>
                <div className="flex justify-between">
                  <span>Lease Term:</span>
                  <span className="font-medium">{property.leaseTerm}</span>
                </div>
                <div className="flex justify-between">
                  <span>Security Deposit:</span>
                  <span className="font-medium">${property.deposit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Pet Policy:</span>
                  <span className="font-medium">{property.petPolicy}</span>
                </div>
                <div className="flex justify-between">
                  <span>Parking:</span>
                  <span className="font-medium">{property.parking}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Amenities and landlord info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-3">Amenities</h3>
              <div className="grid grid-cols-2 gap-3">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center text-gray-600">
                    {getAmenityIcon(amenity)}
                    <span className="ml-2">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-3">Landlord Information</h3>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{property.landlord.name}</span>
                  <div className="flex items-center text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-gray-600 ml-1">{property.landlord.rating}</span>
                  </div>
                </div>
                <div className="text-gray-600 text-sm">
                  <div>📞 {property.landlord.phone}</div>
                  <div>✉️ {property.landlord.email}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const CartView = () => (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center mb-6">
        <button
          onClick={() => setCurrentView('home')}
          className="flex items-center text-gray-600 hover:text-gray-800 mr-4"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Back to listings
        </button>
        <h1 className="text-3xl font-bold text-gray-800">
          Your Cart ({cart.length} {cart.length === 1 ? 'item' : 'items'})
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-600 mb-2">Your cart is empty</h3>
          <p className="text-gray-500 mb-4">Add some properties to get started</p>
          <button
            onClick={() => setCurrentView('home')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Browse Properties
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm border p-4 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <div className="flex items-center text-gray-600 text-sm">
                    <MapPin className="w-4 h-4 mr-1" />
                    {item.location}
                  </div>
                  <div className="text-blue-600 font-bold">
                    ${item.price.toLocaleString()}/month
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    const property = properties.find(p => p.id === item.id);
                    if (property) viewPropertyDetails(property);
                  }}
                  className="text-blue-600 hover:text-blue-800 transition-colors"
                >
                  View Details
                </button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 hover:text-red-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
          
          <div className="bg-gray-50 rounded-xl p-6 mt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Cart Summary</h3>
              <div className="text-2xl font-bold text-blue-600">
                Total: ${cart.reduce((sum, item) => sum + item.price, 0).toLocaleString()}/month
              </div>
            </div>
            <div className="flex space-x-4">
              <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Proceed to Application
              </button>
              <button
                onClick={() => {
                  setCart([]);
                  localStorage.removeItem('flatfinder-cart');
                }}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (showLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <Home className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-800">FlatFinder</h1>
            <p className="text-gray-600 mt-2">Sign in to your account</p>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={loginData.email}
                onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your password"
              />
            </div>
            
            {loginError && (
              <div className="text-red-600 text-sm text-center">{loginError}</div>
            )}
            
            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Sign In
            </button>
          </div>
        
          
         
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Home className="w-8 h-8 text-blue-600" />
            <h1 
              className="text-2xl font-bold text-gray-800 cursor-pointer"
              onClick={() => setCurrentView('home')}
            >
              FlatFinder
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            {user && (
              <button
                onClick={() => setCurrentView('cart')}
                className="relative flex items-center space-x-1 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Cart</span>
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cart.length}
                  </span>
                )}
              </button>
            )}
            
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-gray-700">Welcome, {user.name}!</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="flex items-center space-x-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <User className="w-4 h-4" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {currentView === 'home' && (
          <>
            {/* Search and Filters */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search properties..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Types</option>
                  <option value="studio">Studio</option>
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="loft">Loft</option>
                  <option value="penthouse">Penthouse</option>
                </select>
                
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Min Price: ${priceRange[0]}</label>
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="100"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Max Price: ${priceRange[1]}</label>
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    step="100"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Results Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                Available Properties ({filteredProperties.length})
              </h2>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                {user ? (
                  <>
                    <span>{favorites.length} favorite{favorites.length !== 1 ? 's' : ''}</span>
                    <span>{cart.length} in cart</span>
                  </>
                ) : (
                  <button
                    onClick={() => setShowLogin(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    Sign in to save favorites & add to cart
                  </button>
                )}
              </div>
            </div>

            {/* Properties Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.map(property => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            {filteredProperties.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">🏠</div>
                <h3 className="text-xl font-medium text-gray-600 mb-2">No properties found</h3>
                <p className="text-gray-500">Try adjusting your search criteria</p>
              </div>
            )}
          </>
        )}

        {currentView === 'details' && selectedProperty && (
          <PropertyDetails property={selectedProperty} />
        )}

        {currentView === 'cart' && (
          <CartView />
        )}
      </div>
    </div>
  );
};

export default FlatFinder;