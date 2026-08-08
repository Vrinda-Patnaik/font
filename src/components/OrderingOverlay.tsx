import React, { useState, useEffect } from 'react';
import { MENU_ITEMS } from '../data/menu';
import { MenuItem, CartItem } from '../types';
import { X, ShoppingBag, Plus, Minus, Check, Clock, Coffee, Sparkles, ArrowRight, Phone, User, CheckCircle2 } from 'lucide-react';

interface OrderingOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedItem?: MenuItem | null;
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
}

export const OrderingOverlay: React.FC<OrderingOverlayProps> = ({
  isOpen,
  onClose,
  preselectedItem,
  cart,
  setCart,
}) => {
  const [selectedItem, setSelectedItem] = useState<MenuItem>(preselectedItem || MENU_ITEMS[0]);
  const [temperature, setTemperature] = useState<'Hot' | 'Iced'>('Hot');
  const [milk, setMilk] = useState<'Whole Milk' | 'Oat Milk' | 'Almond Milk' | 'Coconut Milk' | 'No Milk'>('Oat Milk');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [quantity, setQuantity] = useState<number>(1);

  // Customer Details & Checkout State
  const [pickupTime, setPickupTime] = useState<string>('In 15–20 Mins');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [orderPlaced, setOrderPlaced] = useState<boolean>(false);
  const [simulatedOrderNum, setSimulatedOrderNum] = useState<string>('');

  useEffect(() => {
    if (preselectedItem) {
      setSelectedItem(preselectedItem);
      if (preselectedItem.tempOptions?.length) {
        setTemperature(preselectedItem.tempOptions[0]);
      }
    }
  }, [preselectedItem]);

  if (!isOpen) return null;

  const addonPrices: Record<string, number> = {
    'Extra Espresso Shot': 1.25,
    'Cold Foam': 1.50,
    'Vanilla Syrup': 0.75,
    'Caramel Drizzle': 0.75,
    'Extra Avocado': 2.00,
  };

  const calculateItemUnitPrice = (item: MenuItem, addons: string[]): number => {
    const base = item.basePriceNum || 6.25;
    const addonsTotal = addons.reduce((acc, addon) => acc + (addonPrices[addon] || 0), 0);
    return base + addonsTotal;
  };

  const handleAddToCart = () => {
    const unitPrice = calculateItemUnitPrice(selectedItem, selectedAddons);
    const newCartItem: CartItem = {
      cartId: `${selectedItem.id}-${Date.now()}`,
      item: selectedItem,
      quantity,
      temperature: selectedItem.tempOptions ? temperature : undefined,
      milk: selectedItem.allowsMilkOptions ? milk : undefined,
      addons: selectedAddons,
      unitPrice,
    };

    setCart((prev) => [...prev, newCartItem]);
    // Reset selection defaults
    setSelectedAddons([]);
    setQuantity(1);
  };

  const handleRemoveCartItem = (cartId: string) => {
    setCart((prev) => prev.filter((i) => i.cartId !== cartId));
  };

  const subtotal = cart.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0);
  const hstTax = subtotal * 0.13; // 13% Ontario HST
  const total = subtotal + hstTax;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const randomNum = Math.floor(1000 + Math.random() * 9000).toString();
    setSimulatedOrderNum(randomNum);
    setOrderPlaced(true);
  };

  const toggleAddon = (addon: string) => {
    if (selectedAddons.includes(addon)) {
      setSelectedAddons(selectedAddons.filter((a) => a !== addon));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A100C]/90 backdrop-blur-xl flex items-center justify-center p-2 sm:p-4 animate-fadeIn">
      <div className="relative w-full max-w-5xl bg-[#2C1E16] border border-[#3E2723] rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[92vh]">
        
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#1A100C] border-b border-[#3E2723] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#51D1C5]/20 text-[#51D1C5] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-[#FBF8F3]">FONT ORDER EXPRESS</h2>
              <p className="text-[10px] text-[#8A9A86] font-mono">160 Hwy 20 W, Fonthill • Pickup System</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#3E2723]/60 text-[#E8DFC8] hover:text-[#FBF8F3] hover:bg-[#3E2723] transition-colors"
            aria-label="Close Order Overlay"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        {orderPlaced ? (
          /* Confirmation Screen */
          <div className="p-8 sm:p-12 text-center space-y-6 my-auto overflow-y-auto">
            <div className="w-20 h-20 rounded-full bg-[#76BFA8]/20 text-[#76BFA8] flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#76BFA8]">
                Simulated Pick-up Request #FONT-{simulatedOrderNum}
              </span>
              <h3 className="font-serif text-4xl sm:text-5xl font-bold text-[#FBF8F3] mt-2">
                Order Received ☕
              </h3>
              <p className="text-sm sm:text-base text-[#E8DFC8]/90 max-w-md mx-auto mt-2">
                Your pickup request has been simulated for <span className="text-[#76BFA8] font-semibold">{customerName || 'Font Guest'}</span>.
              </p>
            </div>

            <div className="bg-[#1A100C] border border-[#3E2723] rounded-2xl p-6 max-w-md mx-auto text-left space-y-3 font-mono text-xs text-[#E8DFC8]">
              <div className="flex justify-between border-b border-[#3E2723] pb-2 text-[#76BFA8] font-bold">
                <span>ESTIMATED PICKUP</span>
                <span>{pickupTime}</span>
              </div>
              <div className="space-y-1 py-1">
                {cart.map((c) => (
                  <div key={c.cartId} className="flex justify-between">
                    <span>{c.quantity}x {c.item.name} ({c.temperature || 'Std'})</span>
                    <span>${(c.unitPrice * c.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between border-t border-[#3E2723] pt-2 text-[#FBF8F3] font-bold text-sm">
                <span>TOTAL PAID</span>
                <span>${total.toFixed(2)} CAD</span>
              </div>
            </div>

            <div className="pt-4 flex justify-center gap-4">
              <button
                onClick={() => {
                  setCart([]);
                  setOrderPlaced(false);
                  onClose();
                }}
                className="px-8 py-3 rounded-full bg-[#76BFA8] text-[#1A100C] text-xs font-bold uppercase tracking-wider hover:bg-[#62A892] transition-colors"
              >
                Back to Font Experience
              </button>
            </div>
          </div>
        ) : (
          /* Main Order Builder Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto flex-1">
            
            {/* Left: Item Selection & Customizer (7 Cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#3E2723]">
              
              {/* Item Selector Dropdown / Grid */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-mono text-[#8A9A86] mb-2">
                  Select Item to Customize
                </label>
                <select
                  value={selectedItem.id}
                  onChange={(e) => {
                    const found = MENU_ITEMS.find((i) => i.id === e.target.value);
                    if (found) setSelectedItem(found);
                  }}
                  className="w-full bg-[#1A100C] border border-[#3E2723] rounded-xl px-4 py-3 text-sm text-[#FBF8F3] focus:outline-none focus:border-[#5E9B8B]"
                >
                  {MENU_ITEMS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — {item.price || '$6.25'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Active Item Card Banner */}
              <div className="bg-[#1A100C]/80 border border-[#3E2723] rounded-2xl p-4 flex gap-4 items-center">
                {selectedItem.image && (
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.name}
                    className="w-20 h-20 rounded-xl object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#FBF8F3]">{selectedItem.name}</h4>
                  <p className="text-xs text-[#E8DFC8]/80 line-clamp-2 mt-1">{selectedItem.description}</p>
                  <span className="text-xs font-mono text-[#5E9B8B] font-bold mt-1 block">
                    Base: {selectedItem.price || '$6.25'}
                  </span>
                </div>
              </div>

              {/* Customizations: Temperature */}
              {selectedItem.tempOptions && selectedItem.tempOptions.length > 0 && (
                <div>
                  <label className="block text-xs uppercase tracking-wider font-mono text-[#8A9A86] mb-2">
                    Temperature
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {selectedItem.tempOptions.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTemperature(t)}
                        className={`py-2.5 rounded-xl text-xs font-bold uppercase transition-all ${
                          temperature === t
                            ? 'bg-[#5E9B8B] text-[#1A100C]'
                            : 'bg-[#1A100C] text-[#E8DFC8] border border-[#3E2723]'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Customizations: Milk */}
              {selectedItem.allowsMilkOptions && (
                <div>
                  <label className="block text-xs uppercase tracking-wider font-mono text-[#8A9A86] mb-2">
                    Milk Selection
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                    {(['Oat Milk', 'Whole Milk', 'Almond Milk', 'Coconut Milk', 'No Milk'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMilk(m)}
                        className={`p-2 rounded-xl text-xs font-medium border transition-all ${
                          milk === m
                            ? 'bg-[#3E2723] text-[#5E9B8B] border-[#5E9B8B]'
                            : 'bg-[#1A100C] text-[#E8DFC8]/80 border-[#3E2723]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Customizations: Addons */}
              {selectedItem.allowsAddons && (
                <div>
                  <label className="block text-xs uppercase tracking-wider font-mono text-[#8A9A86] mb-2">
                    Optional Add-ons & Flavor
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(addonPrices).map(([addon, price]) => {
                      const isSelected = selectedAddons.includes(addon);
                      return (
                        <button
                          key={addon}
                          type="button"
                          onClick={() => toggleAddon(addon)}
                          className={`p-2.5 rounded-xl text-xs text-left flex justify-between items-center border transition-all ${
                            isSelected
                              ? 'bg-[#3E2723] text-[#5E9B8B] border-[#5E9B8B]'
                              : 'bg-[#1A100C] text-[#E8DFC8]/80 border-[#3E2723]'
                          }`}
                        >
                          <span>{addon}</span>
                          <span className="font-mono text-[10px] text-[#8A9A86]">+${price.toFixed(2)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity & Add to Cart Button */}
              <div className="flex items-center gap-4 pt-4 border-t border-[#3E2723]">
                <div className="flex items-center border border-[#3E2723] rounded-xl bg-[#1A100C] p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-[#E8DFC8] hover:text-[#FBF8F3]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-mono font-bold text-sm text-[#FBF8F3]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-[#E8DFC8] hover:text-[#FBF8F3]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 rounded-xl bg-[#5E9B8B] text-[#1A100C] text-xs font-bold uppercase tracking-wider hover:bg-[#72B0A0] transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add to Order Bag (${(calculateItemUnitPrice(selectedItem, selectedAddons) * quantity).toFixed(2)})</span>
                </button>
              </div>

            </div>

            {/* Right: Cart Summary & Checkout Form (5 Cols) */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-[#1A100C]/60 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#FBF8F3] mb-4 flex items-center justify-between">
                  <span>YOUR BAG</span>
                  <span className="text-xs font-mono text-[#5E9B8B] font-normal">{cart.length} ITEMS</span>
                </h3>

                {/* Cart Items List */}
                {cart.length === 0 ? (
                  <div className="text-center py-12 border border-dashed border-[#3E2723] rounded-2xl p-6">
                    <Coffee className="w-8 h-8 text-[#8A9A86] mx-auto mb-2 opacity-50" />
                    <p className="text-xs text-[#8A9A86] font-mono">Your bag is currently empty.</p>
                    <p className="text-[11px] text-[#E8DFC8]/60 mt-1">Select an item on the left to customize.</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
                    {cart.map((cItem) => (
                      <div
                        key={cItem.cartId}
                        className="bg-[#1A100C] border border-[#3E2723] rounded-xl p-3 flex items-start justify-between text-xs"
                      >
                        <div>
                          <span className="font-bold text-[#FBF8F3] block">
                            {cItem.quantity}x {cItem.item.name}
                          </span>
                          <span className="text-[10px] text-[#8A9A86] font-mono block mt-0.5">
                            {[cItem.temperature, cItem.milk, ...(cItem.addons || [])].filter(Boolean).join(' • ')}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[#5E9B8B] font-bold">
                            ${(cItem.unitPrice * cItem.quantity).toFixed(2)}
                          </span>
                          <button
                            onClick={() => handleRemoveCartItem(cItem.cartId)}
                            className="text-[#8A9A86] hover:text-[#C86D51] p-1"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pickup Info & Submit */}
              <form onSubmit={handlePlaceOrder} className="space-y-4 pt-4 border-t border-[#3E2723]">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-mono text-[#8A9A86] mb-1">
                    Pickup Time
                  </label>
                  <select
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full bg-[#1A100C] border border-[#3E2723] rounded-xl px-3 py-2 text-xs text-[#FBF8F3] focus:outline-none"
                  >
                    <option value="In 10–15 Mins">ASAP — In 10–15 Mins</option>
                    <option value="In 20–30 Mins">In 20–30 Mins</option>
                    <option value="In 45 Mins">In 45 Mins</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-mono text-[#8A9A86] mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#1A100C] border border-[#3E2723] rounded-xl px-3 py-2 text-xs text-[#FBF8F3] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-mono text-[#8A9A86] mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (289) 000-0000"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-[#1A100C] border border-[#3E2723] rounded-xl px-3 py-2 text-xs text-[#FBF8F3] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-1 font-mono text-xs text-[#8A9A86] pt-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ontario HST (13%)</span>
                    <span>${hstTax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#FBF8F3] text-sm pt-1 border-t border-[#3E2723]">
                    <span>Total</span>
                    <span className="text-[#5E9B8B]">${total.toFixed(2)} CAD</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={cart.length === 0}
                  className={`w-full py-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg ${
                    cart.length > 0
                      ? 'bg-[#5E9B8B] text-[#1A100C] hover:bg-[#72B0A0] glow-aquamarine'
                      : 'bg-[#3E2723]/50 text-[#8A9A86] cursor-not-allowed'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>Simulate Order Pickup</span>
                </button>
              </form>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
