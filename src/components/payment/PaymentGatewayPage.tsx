import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { 
  ChevronLeft, 
  CreditCard,
  Shield,
  Check,
  Star,
  Clock,
  Users,
  BookOpen,
  Lock,
  AlertCircle,
  Gift,
  Smartphone,
  Wallet
} from 'lucide-react';

interface PaymentGatewayPageProps {
  onBack: () => void;
  onNavigate: (page: string) => void;
  courseData?: {
    id: number;
    title: string;
    instructor: string;
    price: number;
    originalPrice?: number;
    rating: number;
    students: number;
    duration: string;
    thumbnail: string;
    features: string[];
  };
}

export function PaymentGatewayPage({ onBack, onNavigate, courseData }: PaymentGatewayPageProps) {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; amount: number; type: 'percentage' | 'fixed' } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    country: '',
    zipCode: ''
  });

  // Default course data if none provided
  const defaultCourse = {
    id: 1,
    title: "Complete React Developer Course",
    instructor: "John Smith",
    price: 49.99,
    originalPrice: 99.99,
    rating: 4.8,
    students: 12547,
    duration: "42 hours",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
    features: [
      "42 hours of video content",
      "15 coding projects",
      "Certificate of completion",
      "Lifetime access",
      "30-day money-back guarantee"
    ]
  };

  const course = courseData || defaultCourse;
  
  const taxRate = 0.08; // 8% tax
  const discountAmount = appliedDiscount ? 
    (appliedDiscount.type === 'percentage' ? course.price * (appliedDiscount.amount / 100) : appliedDiscount.amount) : 0;
  const subtotal = course.price - discountAmount;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const paymentMethods = [
    { id: 'card', name: 'Credit Card', icon: CreditCard, description: 'Visa, Mastercard, American Express' },
    { id: 'paypal', name: 'PayPal', icon: Wallet, description: 'Pay with your PayPal account' },
    { id: 'apple', name: 'Apple Pay', icon: Smartphone, description: 'Touch ID or Face ID' },
    { id: 'google', name: 'Google Pay', icon: Smartphone, description: 'Pay with Google' }
  ];

  const discountCodes = [
    { code: 'WELCOME20', amount: 20, type: 'percentage' as const },
    { code: 'SAVE10', amount: 10, type: 'fixed' as const },
    { code: 'STUDENT', amount: 15, type: 'percentage' as const }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleApplyDiscount = () => {
    const discount = discountCodes.find(d => d.code.toLowerCase() === discountCode.toLowerCase());
    if (discount) {
      setAppliedDiscount(discount);
    }
  };

  const handleRemoveDiscount = () => {
    setAppliedDiscount(null);
    setDiscountCode('');
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onNavigate('payment-success');
    }, 3000);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-3">
                <CreditCard className="w-6 h-6 text-[#059669]" />
                <h1 className="text-xl font-semibold text-[#003366]">Secure Checkout</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-green-600" />
              <span className="text-sm text-green-600 font-medium">SSL Secured</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <span className="w-6 h-6 bg-[#059669] text-white rounded-full flex items-center justify-center text-sm">1</span>
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="mt-1"
                    />
                    <p className="text-sm text-gray-600 mt-1">We'll send your receipt and course access here</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] flex items-center gap-2">
                  <span className="w-6 h-6 bg-[#059669] text-white rounded-full flex items-center justify-center text-sm">2</span>
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Payment Method Selection */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {paymentMethods.map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setSelectedPaymentMethod(method.id)}
                        className={`p-4 border-2 rounded-lg text-left transition-all ${
                          selectedPaymentMethod === method.id
                            ? 'border-[#059669] bg-green-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <method.icon className={`w-6 h-6 ${
                            selectedPaymentMethod === method.id ? 'text-[#059669]' : 'text-gray-600'
                          }`} />
                          <div>
                            <p className="font-medium text-[#003366]">{method.name}</p>
                            <p className="text-sm text-gray-600">{method.description}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Card Payment Form */}
                  {selectedPaymentMethod === 'card' && (
                    <div className="space-y-4 mt-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input
                            id="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            value={formData.cardNumber}
                            onChange={(e) => handleInputChange('cardNumber', formatCardNumber(e.target.value))}
                            maxLength={19}
                            className="mt-1"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="expiryDate">Expiry Date</Label>
                          <Input
                            id="expiryDate"
                            placeholder="MM/YY"
                            value={formData.expiryDate}
                            onChange={(e) => handleInputChange('expiryDate', formatExpiryDate(e.target.value))}
                            maxLength={5}
                            className="mt-1"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            placeholder="123"
                            value={formData.cvv}
                            onChange={(e) => handleInputChange('cvv', e.target.value.replace(/\D/g, ''))}
                            maxLength={4}
                            className="mt-1"
                          />
                        </div>
                        
                        <div className="md:col-span-2">
                          <Label htmlFor="cardName">Cardholder Name</Label>
                          <Input
                            id="cardName"
                            placeholder="John Smith"
                            value={formData.cardName}
                            onChange={(e) => handleInputChange('cardName', e.target.value)}
                            className="mt-1"
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="country">Country</Label>
                          <Select value={formData.country} onValueChange={(value) => handleInputChange('country', value)}>
                            <SelectTrigger className="mt-1">
                              <SelectValue placeholder="Select country" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="us">United States</SelectItem>
                              <SelectItem value="ca">Canada</SelectItem>
                              <SelectItem value="uk">United Kingdom</SelectItem>
                              <SelectItem value="au">Australia</SelectItem>
                              <SelectItem value="de">Germany</SelectItem>
                              <SelectItem value="fr">France</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div>
                          <Label htmlFor="zipCode">ZIP/Postal Code</Label>
                          <Input
                            id="zipCode"
                            placeholder="12345"
                            value={formData.zipCode}
                            onChange={(e) => handleInputChange('zipCode', e.target.value)}
                            className="mt-1"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Other Payment Methods */}
                  {selectedPaymentMethod !== 'card' && (
                    <div className="p-6 border border-gray-200 rounded-lg bg-gray-50 text-center">
                      <p className="text-gray-600">
                        You'll be redirected to {paymentMethods.find(m => m.id === selectedPaymentMethod)?.name} to complete your payment
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Security Notice */}
            <Card className="card-shadow border-green-200 bg-green-50">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-green-600" />
                  <div>
                    <p className="font-medium text-green-800">Your payment is secured</p>
                    <p className="text-sm text-green-700">
                      We use industry-standard SSL encryption to protect your personal and payment information.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Course Details */}
            <Card className="card-shadow">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  
                  <div>
                    <h3 className="font-semibold text-[#003366] mb-2">{course.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">by {course.instructor}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-medium text-[#003366] text-sm">What's included:</h4>
                      {course.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                          <Check className="w-4 h-4 text-green-600" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Discount Code */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] text-lg flex items-center gap-2">
                  <Gift className="w-5 h-5" />
                  Discount Code
                </CardTitle>
              </CardHeader>
              <CardContent>
                {!appliedDiscount ? (
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter discount code"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      className="flex-1"
                    />
                    <Button 
                      variant="outline" 
                      onClick={handleApplyDiscount}
                      disabled={!discountCode.trim()}
                    >
                      Apply
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-600" />
                      <span className="font-medium text-green-800">{appliedDiscount.code}</span>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleRemoveDiscount}
                      className="text-green-700 hover:text-green-800"
                    >
                      Remove
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="text-[#003366] text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Course Price</span>
                    <div className="text-right">
                      {course.originalPrice && course.originalPrice > course.price && (
                        <span className="text-sm text-gray-500 line-through">${course.originalPrice}</span>
                      )}
                      <span className="ml-2">${course.price.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  {appliedDiscount && (
                    <div className="flex items-center justify-between text-green-600">
                      <span>Discount ({appliedDiscount.code})</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between text-gray-600">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center justify-between text-lg font-semibold text-[#003366]">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
                
                <Button 
                  className="w-full mt-6 bg-[#059669] hover:bg-[#047857] text-white"
                  size="lg"
                  onClick={handlePayment}
                  disabled={isProcessing || !formData.email || (selectedPaymentMethod === 'card' && (!formData.cardNumber || !formData.expiryDate || !formData.cvv || !formData.cardName))}
                >
                  {isProcessing ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4" />
                      Complete Payment (${total.toFixed(2)})
                    </div>
                  )}
                </Button>
                
                <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-600">
                  <AlertCircle className="w-4 h-4" />
                  <span>30-day money-back guarantee</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}