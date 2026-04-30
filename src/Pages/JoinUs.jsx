import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, Calendar, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
const JoinUs = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    emailUpdates: true
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (!formData.firstName) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }

    if (!formData.gender) {
      newErrors.gender = 'Please select your gender';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Join Us (Registration)
  const handleJoinUs = (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Get existing users from localStorage
      const users = JSON.parse(localStorage.getItem('nikeUsers') || '[]');
      
      // Check if email already exists
      const emailExists = users.some(user => user.email === formData.email);
      
      if (emailExists) {
        setMessage({ 
          type: 'error', 
          text: 'This email is already registered. Please sign in instead.' 
        });
        setIsLoading(false);
        return;
      }

      // Add new user
      const newUser = {
        id: Date.now(),
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        emailUpdates: formData.emailUpdates,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      localStorage.setItem('nikeUsers', JSON.stringify(users));

      // Auto login - Set current user
      localStorage.setItem('nikeCurrentUser', JSON.stringify({
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        dateOfBirth: newUser.dateOfBirth
      }));

      setMessage({ 
        type: 'success', 
        text: `Welcome to Nike, ${formData.firstName}! Redirecting...` 
      });

      // Redirect to homepage after 1.5 seconds
      setTimeout(() => {
        window.location.href = '/';
      }, 1500);

      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Nike Logo */}
        <div className="text-center mb-8">
          <svg className="w-16 h-16 mx-auto mb-6" viewBox="0 0 24 24" fill="black">
            <path d="M24 7.8L6.442 15.276c-1.456.616-2.679.925-3.668.925-1.12 0-1.933-.392-2.437-1.177-.317-.504-.41-1.143-.28-1.918.13-.775.476-1.6 1.036-2.478.467-.71 1.232-1.643 2.297-2.8a6.122 6.122 0 00-.784 1.848c-.233.93-.151 1.704.245 2.325.43.672 1.177 1.008 2.24 1.008.84 0 1.809-.28 2.905-.84L24 7.8z"/>
          </svg>
          <h1 className="text-3xl md:text-4xl font-black text-black mb-2 tracking-tight">
            BECOME A NIKE MEMBER
          </h1>
          <p className="text-gray-600 text-sm">
            Create your Nike Member profile and get first access to the very best of Nike products, inspiration and community.
          </p>
        </div>

        {/* Success/Error Message */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
            message.type === 'success' 
              ? 'bg-green-50 text-green-800 border border-green-200' 
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {message.type === 'success' ? (
              <CheckCircle size={20} />
            ) : (
              <AlertCircle size={20} />
            )}
            <span className="text-sm font-medium">{message.text}</span>
          </div>
        )}

        {/* Join Us Form */}
        <form onSubmit={handleJoinUs} className="space-y-5">
          {/* Email Field */}
          <div>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                className={`w-full pl-12 pr-4 py-4 border-2 rounded-md text-base focus:outline-none transition-colors ${
                  errors.email 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-gray-300 focus:border-black'
                }`}
              />
            </div>
            {errors.email && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.email}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className={`w-full pl-12 pr-12 py-4 border-2 rounded-md text-base focus:outline-none transition-colors ${
                  errors.password 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-gray-300 focus:border-black'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.password}
              </p>
            )}
          </div>

          {/* First Name */}
          <div>
            <div className="relative">
              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
                className={`w-full pl-12 pr-4 py-4 border-2 rounded-md text-base focus:outline-none transition-colors ${
                  errors.firstName 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-gray-300 focus:border-black'
                }`}
              />
            </div>
            {errors.firstName && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.firstName}
              </p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <div className="relative">
              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                className={`w-full pl-12 pr-4 py-4 border-2 rounded-md text-base focus:outline-none transition-colors ${
                  errors.lastName 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-gray-300 focus:border-black'
                }`}
              />
            </div>
            {errors.lastName && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.lastName}
              </p>
            )}
          </div>

          {/* Date of Birth */}
          <div>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                className={`w-full pl-12 pr-4 py-4 border-2 rounded-md text-base focus:outline-none transition-colors ${
                  errors.dateOfBirth 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-gray-300 focus:border-black'
                }`}
              />
            </div>
            {errors.dateOfBirth && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.dateOfBirth}
              </p>
            )}
            <p className="mt-2 text-xs text-gray-500">
              Get a Nike Member Reward every year on your Birthday.
            </p>
          </div>

          {/* Gender Selection */}
          <div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, gender: 'male' }))}
                className={`py-4 border-2 rounded-md font-medium transition-colors ${
                  formData.gender === 'male'
                    ? 'border-black bg-black text-white'
                    : 'border-gray-300 text-gray-700 hover:border-gray-400'
                }`}
              >
                Male
              </button>
              <button
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, gender: 'female' }))}
                className={`py-4 border-2 rounded-md font-medium transition-colors ${
                  formData.gender === 'female'
                    ? 'border-black bg-black text-white'
                    : 'border-gray-300 text-gray-700 hover:border-gray-400'
                }`}
              >
                Female
              </button>
            </div>
            {errors.gender && (
              <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                <AlertCircle size={14} />
                {errors.gender}
              </p>
            )}
          </div>

          {/* Email Updates Checkbox */}
          <label className="flex items-start cursor-pointer">
            <input
              type="checkbox"
              name="emailUpdates"
              checked={formData.emailUpdates}
              onChange={handleChange}
              className="w-5 h-5 mt-0.5 rounded border-gray-300 text-black focus:ring-black"
            />
            <span className="ml-3 text-sm text-gray-600">
              Sign up for emails to get updates from Nike on products, offers and your Member benefits
            </span>
          </label>

          {/* Privacy Policy Text */}
          <p className="text-xs text-gray-500 text-center">
            By creating an account, you agree to Nike's{' '}
            <a href="#" className="underline hover:text-black">Privacy Policy</a>
            {' '}and{' '}
            <a href="#" className="underline hover:text-black">Terms of Use</a>.
          </p>

          {/* Join Us Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-black text-white font-bold py-4 rounded-md hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isLoading ? 'CREATING ACCOUNT...' : 'JOIN US'}
          </button>
        </form>

        {/* Sign In Link */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Already a Member?{' '}
            <Link href="/Login" className="text-black font-bold underline hover:text-gray-700">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default JoinUs;
