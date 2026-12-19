import React, { useState } from 'react';
import {
  Printer,
  Sparkles,
  PackageCheck,
  CheckCircle2,
  Truck,
  ShieldCheck,
  FileCheck,
  CreditCard,
  Layers,
  ChevronRight,
  Eye,
  Sliders,
  Box,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  PrintOrderSpec,
  CoverMaterial,
  FoilStamping,
  PaperType,
  BindingType,
  AlbumSpread,
} from '../../types';

interface PrintStudioProps {
  printSpec: PrintOrderSpec;
  setPrintSpec: React.Dispatch<React.SetStateAction<PrintOrderSpec>>;
  spreads: AlbumSpread[];
}

export const PrintStudio: React.FC<PrintStudioProps> = ({
  printSpec,
  setPrintSpec,
  spreads,
}) => {
  const [activeProofSpreadIndex, setActiveProofSpreadIndex] = useState<number>(0);
  const [showProofGrid, setShowProofGrid] = useState<boolean>(false);
  const [orderSubmitting, setOrderSubmitting] = useState<boolean>(false);
  const [placedOrder, setPlacedOrder] = useState<any | null>(null);

  // Material Swatches
  const materialOptions: {
    material: CoverMaterial;
    swatches: { name: string; hex: string }[];
  }[] = [
    {
      material: 'Italian Linen',
      swatches: [
        { name: 'Forest Sage', hex: '#3C4039' },
        { name: 'Oatmeal Natural', hex: '#D8CEBE' },
        { name: 'French Navy', hex: '#233044' },
        { name: 'Dusty Rose', hex: '#C49A9A' },
      ],
    },
    {
      material: 'Vegan Tuscan Leather',
      swatches: [
        { name: 'Cognac Saddle', hex: '#8B4513' },
        { name: 'Espresso Dark', hex: '#362B28' },
        { name: 'Bone Ivory', hex: '#EAE6DF' },
      ],
    },
    {
      material: 'Velvet Touch',
      swatches: [
        { name: 'Midnight Emerald', hex: '#1B3B2B' },
        { name: 'Royal Sapphire', hex: '#1C2E4A' },
      ],
    },
  ];

  // Dynamic Price Calculator
  const calculateTotal = () => {
    let base = 280;
    if (printSpec.size === '10x10') base = 330;
    if (printSpec.size === '12x12') base = 385;
    if (printSpec.size === '11x14') base = 440;

    const extraPages = Math.max(0, printSpec.pagesCount - 20) * 4;
    const boxFee = printSpec.giftBoxIncluded ? 65 : 0;
    const shippingFee = printSpec.shippingSpeed.includes('Express') ? 35 : 0;

    return base + extraPages + boxFee + shippingFee;
  };

  // Spine thickness calculation
  const spineThickness = (printSpec.pagesCount * 0.04).toFixed(2);

  // Handle Order Placement
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...printSpec,
          estimatedPrice: calculateTotal(),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setPlacedOrder(data.order);
        confetti({
          particleCount: 110,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#10b981', '#fbbf24', '#f43f5e'],
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setOrderSubmitting(false);
    }
  };

  const activeSpread = spreads[activeProofSpreadIndex] || spreads[0];

  return (
    <div className="w-full min-h-screen bg-[#F7F5F2] text-neutral-900 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header Title */}
        <div className="border-b border-neutral-300/80 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-2">
              <Printer className="w-3.5 h-3.5" />
              <span>Fine-Art Print-on-Demand Fulfillment</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif-luxury font-light text-neutral-900">
              Heirloom Photobook Studio
            </h1>
            <p className="text-neutral-600 text-xs sm:text-sm mt-1">
              Crafted in Florence, Italy with museum-grade archival cotton rag, seamless flush-mount layflat binding, and artisan foil debossing.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-white px-5 py-3 rounded-2xl border border-neutral-200/80 shadow-xs">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-neutral-500">Estimated Total</div>
              <div className="text-2xl font-serif-luxury font-semibold text-neutral-900">
                ${calculateTotal()} <span className="text-xs font-normal text-neutral-500">USD</span>
              </div>
            </div>
            <a
              href="#order-checkout-form"
              className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold tracking-wide transition shadow-sm"
            >
              Order Print Run
            </a>
          </div>
        </div>

        {/* Order Confirmed Banner if just placed */}
        {placedOrder && (
          <div className="p-6 rounded-3xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-serif-luxury font-medium text-emerald-900">
                  Fulfillment Order Confirmed! (ID: {placedOrder.id})
                </h3>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Print files pre-flighted at 300 DPI. Dispatched to Italian binding atelier with tracking: <strong>{placedOrder.trackingCode}</strong>.
                </p>
              </div>
            </div>
            <button
              onClick={() => setPlacedOrder(null)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Main Grid: Configurator on Left, Live Proof Sheet on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ================= LEFT: CONFIGURATOR (7 cols) ================= */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-neutral-200/80 p-6 sm:p-8 shadow-xs space-y-8">
            <div className="border-b border-neutral-100 pb-4">
              <h2 className="text-2xl font-serif-luxury font-medium text-neutral-900">
                Album Specifications
              </h2>
              <p className="text-xs text-neutral-500">Customize size, materials, debossing, and paper grade.</p>
            </div>

            {/* 1. Size Choice */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-3">
                1. Album Dimension & Aspect
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { size: '8x8', label: '8 × 8 in', desc: 'Petite Square' },
                  { size: '10x10', label: '10 × 10 in', desc: 'Classic Square' },
                  { size: '12x12', label: '12 × 12 in', desc: 'Grand Master' },
                  { size: '11x14', label: '11 × 14 in', desc: 'Landscape Gallery' },
                ].map((s) => (
                  <button
                    key={s.size}
                    type="button"
                    onClick={() => setPrintSpec({ ...printSpec, size: s.size as any })}
                    className={`p-3.5 rounded-2xl border text-left transition ${
                      printSpec.size === s.size
                        ? 'bg-neutral-900 text-white border-neutral-900 shadow-md ring-2 ring-neutral-900/20'
                        : 'border-neutral-200 text-neutral-800 hover:border-neutral-300 bg-neutral-50/50'
                    }`}
                  >
                    <div className="text-sm font-semibold">{s.label}</div>
                    <div className="text-[11px] opacity-70 mt-0.5">{s.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Cover Material & Swatch Color */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-3">
                2. Cover Fabric & Leatherette
              </label>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {materialOptions.map((mat) => (
                    <button
                      key={mat.material}
                      type="button"
                      onClick={() =>
                        setPrintSpec({
                          ...printSpec,
                          coverMaterial: mat.material,
                          coverColor: mat.swatches[0].hex,
                        })
                      }
                      className={`p-3.5 rounded-2xl border text-left transition ${
                        printSpec.coverMaterial === mat.material
                          ? 'border-emerald-600 bg-emerald-50/30 text-emerald-950 font-semibold ring-1 ring-emerald-600'
                          : 'border-neutral-200 text-neutral-700 hover:bg-neutral-50'
                      }`}
                    >
                      <div className="text-xs font-semibold">{mat.material}</div>
                    </button>
                  ))}
                </div>

                {/* Swatches for selected material */}
                <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/60">
                  <div className="text-xs font-medium text-neutral-600 mb-2">Available Palette Swatches:</div>
                  <div className="flex items-center gap-3">
                    {materialOptions
                      .find((m) => m.material === printSpec.coverMaterial)
                      ?.swatches.map((swatch) => (
                        <button
                          key={swatch.hex}
                          type="button"
                          onClick={() => setPrintSpec({ ...printSpec, coverColor: swatch.hex })}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs transition ${
                            printSpec.coverColor === swatch.hex
                              ? 'border-neutral-900 bg-white font-semibold shadow-xs ring-1 ring-neutral-900'
                              : 'border-neutral-200 bg-white/70 text-neutral-600'
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span>{swatch.name}</span>
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Foil Debossing Typography */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-3">
                3. Cover Foil Stamping
              </label>
              <div className="space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Gold Foil', 'Rose Gold', 'Silver', 'Blind Deboss'] as FoilStamping[]).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setPrintSpec({ ...printSpec, foilStamping: f })}
                      className={`py-2 px-3 rounded-xl border text-xs font-medium transition text-center ${
                        printSpec.foilStamping === f
                          ? 'bg-amber-100/70 border-amber-500 text-amber-950 font-semibold'
                          : 'border-neutral-200 text-neutral-600'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="block text-[11px] font-medium text-neutral-600 mb-1">
                      Debossed Title Line (UPPERCASE)
                    </label>
                    <input
                      type="text"
                      value={printSpec.debossedTitle}
                      onChange={(e) => setPrintSpec({ ...printSpec, debossedTitle: e.target.value.toUpperCase() })}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs font-serif-luxury tracking-widest uppercase focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-neutral-600 mb-1">
                      Debossed Subtitle / Date Line
                    </label>
                    <input
                      type="text"
                      value={printSpec.debossedSubtitle}
                      onChange={(e) => setPrintSpec({ ...printSpec, debossedSubtitle: e.target.value.toUpperCase() })}
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs font-serif-luxury tracking-widest uppercase focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Archival Paper Stock & Binding */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
                  4. Archival Paper Grade
                </label>
                <select
                  value={printSpec.paperType}
                  onChange={(e) => setPrintSpec({ ...printSpec, paperType: e.target.value as PaperType })}
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900"
                >
                  <option value="Cotton Rag Matte Fine Art (310gsm)">Cotton Rag Matte Fine Art (310gsm)</option>
                  <option value="Fuji Crystal Archival Lustre (240gsm)">Fuji Crystal Archival Lustre (240gsm)</option>
                  <option value="Silk Textured Pearl (280gsm)">Silk Textured Pearl (280gsm)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-700 mb-2">
                  5. Book Spine Binding
                </label>
                <select
                  value={printSpec.bindingType}
                  onChange={(e) => setPrintSpec({ ...printSpec, bindingType: e.target.value as BindingType })}
                  className="w-full px-3 py-2.5 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900"
                >
                  <option value="Flush-Mount Seamless Layflat">Flush-Mount Seamless Layflat (Zero Gutter)</option>
                  <option value="Smyth-Sewn Classic Hardbound">Smyth-Sewn Classic Hardbound</option>
                </select>
              </div>
            </div>

            {/* 5. Page Count Slider & Addons */}
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-neutral-800">Pages Count: {printSpec.pagesCount} pages</div>
                  <div className="text-[11px] text-neutral-500">
                    Calculated Spine Thickness: <strong>{spineThickness} inches</strong> · Weight: ~3.8 lbs
                  </div>
                </div>
                <input
                  type="range"
                  min={20}
                  max={60}
                  step={2}
                  value={printSpec.pagesCount}
                  onChange={(e) => setPrintSpec({ ...printSpec, pagesCount: Number(e.target.value) })}
                  className="w-36 accent-neutral-900"
                />
              </div>

              <div className="pt-3 border-t border-neutral-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Box className="w-4 h-4 text-emerald-700" />
                  <span className="text-xs font-medium text-neutral-800">
                    Include Heirloom Clamshell Gift Box with Ribbon (+ $65)
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={printSpec.giftBoxIncluded}
                  onChange={(e) => setPrintSpec({ ...printSpec, giftBoxIncluded: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* ================= RIGHT: LIVE PROOF SHEET & CHECKOUT (5 cols) ================= */}
          <div className="lg:col-span-5 space-y-6">
            {/* Live Proof Sheet Card */}
            <div className="bg-neutral-900 text-white p-6 rounded-3xl border border-neutral-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-semibold tracking-wide uppercase text-neutral-300">
                    Pre-Flight Print Proof
                  </span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  300 DPI Passed
                </span>
              </div>

              {/* Proof Sheet Canvas Box with Trim & Bleed lines */}
              <div className="relative aspect-[16/10] bg-white text-neutral-900 rounded-xl overflow-hidden shadow-inner flex border-2 border-dashed border-red-400/60 p-2">
                {/* Red dashed bleed safety overlay indicator */}
                <div className="absolute top-1 left-1 text-[9px] text-red-500 font-mono tracking-tighter">
                  3mm Bleed Line
                </div>

                {/* Left side */}
                <div className="w-1/2 h-full border-r border-neutral-300 p-2 flex items-center justify-center relative overflow-hidden bg-neutral-100">
                  {activeSpread.leftPhoto ? (
                    <img src={activeSpread.leftPhoto.url} className="w-full h-full object-cover rounded-xs" />
                  ) : (
                    <div className="text-[10px] text-neutral-500 text-center font-serif-luxury italic">
                      {activeSpread.chapterTitle}
                    </div>
                  )}
                </div>

                {/* Right side */}
                <div className="w-1/2 h-full p-2 flex items-center justify-center relative overflow-hidden bg-neutral-100">
                  {activeSpread.rightPhoto ? (
                    <img src={activeSpread.rightPhoto.url} className="w-full h-full object-cover rounded-xs" />
                  ) : (
                    <div className="text-[10px] text-neutral-500 text-center font-serif-luxury italic">
                      Editorial Narrative Page
                    </div>
                  )}
                </div>
              </div>

              {/* Spread navigator */}
              <div className="flex items-center justify-between text-xs text-neutral-400">
                <span>
                  Spread {activeProofSpreadIndex + 1} of {spreads.length}
                </span>
                <div className="flex gap-1.5">
                  <button
                    disabled={activeProofSpreadIndex === 0}
                    onClick={() => setActiveProofSpreadIndex((p) => Math.max(0, p - 1))}
                    className="px-2.5 py-1 rounded bg-neutral-800 hover:bg-neutral-700 disabled:opacity-30"
                  >
                    Prev
                  </button>
                  <button
                    disabled={activeProofSpreadIndex === spreads.length - 1}
                    onClick={() => setActiveProofSpreadIndex((p) => Math.min(spreads.length - 1, p + 1))}
                    className="px-2.5 py-1 rounded bg-neutral-800 hover:bg-neutral-700 disabled:opacity-30"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>

            {/* Checkout & Delivery Form */}
            <div
              id="order-checkout-form"
              className="bg-white rounded-3xl border border-neutral-200/80 p-6 sm:p-7 shadow-xs space-y-5"
            >
              <h3 className="text-xl font-serif-luxury font-medium text-neutral-900">
                Delivery & Print Run Order
              </h3>

              <form onSubmit={handlePlaceOrder} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-700 uppercase mb-1">
                    Recipient Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={printSpec.shippingAddress.fullName}
                    onChange={(e) =>
                      setPrintSpec({
                        ...printSpec,
                        shippingAddress: { ...printSpec.shippingAddress, fullName: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-neutral-700 uppercase mb-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    required
                    value={printSpec.shippingAddress.street}
                    onChange={(e) =>
                      setPrintSpec({
                        ...printSpec,
                        shippingAddress: { ...printSpec.shippingAddress, street: e.target.value },
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 uppercase mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={printSpec.shippingAddress.city}
                      onChange={(e) =>
                        setPrintSpec({
                          ...printSpec,
                          shippingAddress: { ...printSpec.shippingAddress, city: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-neutral-700 uppercase mb-1">Postal Code</label>
                    <input
                      type="text"
                      required
                      value={printSpec.shippingAddress.zipCode}
                      onChange={(e) =>
                        setPrintSpec({
                          ...printSpec,
                          shippingAddress: { ...printSpec.shippingAddress, zipCode: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-neutral-700 uppercase mb-1">
                    Shipping Speed
                  </label>
                  <select
                    value={printSpec.shippingSpeed}
                    onChange={(e) =>
                      setPrintSpec({
                        ...printSpec,
                        shippingSpeed: e.target.value as any,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-neutral-900"
                  >
                    <option value="Standard Insured (5-7 days)">Standard Insured Freight (5-7 days) - Free</option>
                    <option value="Express Courier (2-3 days)">Express Courier Air Courier (2-3 days) - $35</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={orderSubmitting}
                  className="w-full py-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs tracking-wider uppercase transition shadow-md flex items-center justify-center gap-2"
                >
                  <Truck className="w-4 h-4" />
                  <span>{orderSubmitting ? 'Transmitting to Press...' : `Submit Print Order ($${calculateTotal()})`}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
