using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using BrewCoffee.Api.Models;

namespace BrewCoffee.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Product> Products => Set<Product>();
        public DbSet<ProductVariant> ProductVariants => Set<ProductVariant>();
        public DbSet<Order> Orders => Set<Order>();
        public DbSet<OrderItem> OrderItems => Set<OrderItem>();
        public DbSet<User> Users => Set<User>();
        public DbSet<Inquiry> Inquiries => Set<Inquiry>();
        public DbSet<StoreOutlet> StoreOutlets => Set<StoreOutlet>();
        public DbSet<ProductReview> ProductReviews => Set<ProductReview>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure relationships
            modelBuilder.Entity<Product>()
                .HasMany(p => p.Variants)
                .WithOne()
                .HasForeignKey(v => v.ProductId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Order>()
                .HasMany(o => o.Items)
                .WithOne()
                .HasForeignKey(i => i.OrderId)
                .OnDelete(DeleteBehavior.Cascade);
        }

        public static void EnsureSchema(AppDbContext db)
        {
            db.Database.EnsureCreated();
            db.Database.ExecuteSqlRaw(@"
                CREATE TABLE IF NOT EXISTS inquiries (
                    id uuid PRIMARY KEY,
                    type varchar(30) NOT NULL,
                    full_name varchar(150) NOT NULL,
                    email varchar(150) NOT NULL,
                    phone varchar(30) NOT NULL,
                    company_or_city varchar(150) NOT NULL DEFAULT '',
                    state varchar(100) NOT NULL DEFAULT '',
                    plan_or_volume varchar(150) NOT NULL DEFAULT '',
                    message text NOT NULL DEFAULT '',
                    status varchar(40) NOT NULL DEFAULT 'New',
                    created_at timestamp with time zone NOT NULL DEFAULT now()
                );
                CREATE TABLE IF NOT EXISTS store_outlets (
                    id uuid PRIMARY KEY,
                    name varchar(150) NOT NULL,
                    outlet_type varchar(50) NOT NULL,
                    city varchar(100) NOT NULL,
                    state varchar(100) NOT NULL,
                    address varchar(300) NOT NULL,
                    phone varchar(30) NOT NULL DEFAULT '',
                    hours varchar(100) NOT NULL DEFAULT '7:00 AM - 9:30 PM',
                    is_active boolean NOT NULL DEFAULT true
                );
                CREATE TABLE IF NOT EXISTS product_reviews (
                    id uuid PRIMARY KEY,
                    product_slug varchar(200) NOT NULL,
                    reviewer_name varchar(120) NOT NULL,
                    reviewer_city varchar(100) NOT NULL DEFAULT 'Bengaluru',
                    rating int NOT NULL DEFAULT 5,
                    title varchar(160) NOT NULL DEFAULT '',
                    comment text NOT NULL,
                    verified_purchase boolean NOT NULL DEFAULT true,
                    created_at timestamp with time zone NOT NULL DEFAULT now()
                );
            ");
        }

        public static void SeedData(AppDbContext db)
        {
            if (!db.ProductReviews.Any())
            {
                db.ProductReviews.AddRange(
                    new ProductReview
                    {
                        ProductSlug = "brew-bunch-estate-aroma-80-20",
                        ReviewerName = "Ananya Deshpande",
                        ReviewerCity = "Bengaluru",
                        Rating = 5,
                        Title = "Authentic estate aroma and same-day Bangalore delivery!",
                        Comment = "Ordered Estate Aroma 80:20 in the morning and received it the very same day in Indiranagar. The decoction is thick, golden, and smells heavenly.",
                        VerifiedPurchase = true
                    },
                    new ProductReview
                    {
                        ProductSlug = "brew-bunch-estate-aroma-80-20",
                        ReviewerName = "Raghavendra Kulkarni",
                        ReviewerCity = "Mysuru",
                        Rating = 5,
                        Title = "AAA Grade Seeds make a noticeable difference",
                        Comment = "Smooth finish with zero bitterness even on the second press. The royal blue zip pouch keeps the coffee powder fresh for weeks.",
                        VerifiedPurchase = true
                    },
                    new ProductReview
                    {
                        ProductSlug = "brew-bunch-classic-70-30",
                        ReviewerName = "Karthik Subramanian",
                        ReviewerCity = "Bengaluru",
                        Rating = 5,
                        Title = "Best ₹350 Classic 70:30 filter powder",
                        Comment = "Strong morning wake-up cup! Thick hotel-style froth with full-cream milk. Really lives up to saying bye-bye to sleep.",
                        VerifiedPurchase = true
                    },
                    new ProductReview
                    {
                        ProductSlug = "brew-bunch-black-coffee-dip-bags",
                        ReviewerName = "Sneha Nair",
                        ReviewerCity = "Bengaluru",
                        Rating = 5,
                        Title = "Super convenient for office black coffee",
                        Comment = "Got the Black Coffee Dip Bags free with my 2-pack order and immediately ordered a full box. Tastes like real brewed coffee in 3 minutes!",
                        VerifiedPurchase = true
                    }
                );
                db.SaveChanges();
            }

            if (!db.StoreOutlets.Any())
            {
                db.StoreOutlets.AddRange(
                    new StoreOutlet
                    {
                        Name = "Brew and Bunch Flagship Roastery & Café",
                        OutletType = "Roastery Flagship",
                        City = "Bengaluru",
                        State = "Karnataka",
                        Address = "100 Feet Road, Indiranagar, Bengaluru 560038",
                        Phone = "+91 97396 91331",
                        Hours = "6:30 AM – 10:00 PM"
                    },
                    new StoreOutlet
                    {
                        Name = "Brew and Bunch Same-Day Dispatch Hub",
                        OutletType = "Experience Cafe",
                        City = "Bengaluru",
                        State = "Karnataka",
                        Address = "4th Block, Jayanagar, Bengaluru 560011",
                        Phone = "+91 97396 91331",
                        Hours = "7:00 AM – 9:30 PM"
                    },
                    new StoreOutlet
                    {
                        Name = "Brew and Bunch Heritage Filter House",
                        OutletType = "Experience Cafe",
                        City = "Mysuru",
                        State = "Karnataka",
                        Address = "D Devaraj Urs Road, Mysuru 570001",
                        Phone = "+91 97396 91331",
                        Hours = "7:00 AM – 9:00 PM"
                    },
                    new StoreOutlet
                    {
                        Name = "Brew and Bunch Highland Sourcing Desk",
                        OutletType = "Retail Stockist",
                        City = "Chikkamagaluru",
                        State = "Karnataka",
                        Address = "MG Road, Near Azad Park, Chikkamagaluru 577101",
                        Phone = "+91 97396 91331",
                        Hours = "7:30 AM – 8:30 PM"
                    },
                    new StoreOutlet
                    {
                        Name = "Brew and Bunch Mylapore Filter Counter",
                        OutletType = "Experience Cafe",
                        City = "Chennai",
                        State = "Tamil Nadu",
                        Address = "Luz Church Road, Mylapore, Chennai 600004",
                        Phone = "+91 97396 91331",
                        Hours = "6:30 AM – 9:30 PM"
                    },
                    new StoreOutlet
                    {
                        Name = "Brew and Bunch Jubilee Hills Partner Store",
                        OutletType = "Retail Stockist",
                        City = "Hyderabad",
                        State = "Telangana",
                        Address = "Road No. 36, Jubilee Hills, Hyderabad 500033",
                        Phone = "+91 97396 91331",
                        Hours = "8:00 AM – 9:30 PM"
                    }
                );
                db.SaveChanges();
            }

            var legacyOutlets = db.StoreOutlets
                .Where(o => o.Phone != "+91 97396 91331")
                .ToList();
            if (legacyOutlets.Count > 0)
            {
                foreach (var outlet in legacyOutlets)
                {
                    outlet.Phone = "+91 97396 91331";
                }
                db.SaveChanges();
            }

            if (db.Products.Count() >= 9) return;

            var defaultGrinds = new List<string>
            {
                "South Indian Filter (Medium-Fine)",
                "Whole Beans",
                "French Press / Cold Brew (Coarse)",
                "Espresso / Moka Pot (Fine)"
            };

            var p1 = new Product
            {
                Name = "Brew and Bunch Estate Aroma Filter Coffee",
                Slug = "brew-bunch-estate-aroma-80-20",
                Subtitle = "Coffee 80% + Chicory 20% · AAA Grade Seeds",
                Description = "Our signature royal-blue pouch blend crafted from AAA grade seeds harvested in misty highland coffee gardens. Blended at 80% coffee and 20% roasted chicory for an unmistakable estate aroma and thick golden decoction.",
                Category = "signature",
                RoastLevel = "Medium-Dark Roast",
                Elevation = "4,000 - 4,500 ft",
                Origin = "Karnataka Highlands · Roasted for Bangalore",
                BlendRatio = "Coffee 80% + Chicory 20%",
                Notes = new List<string> { "Dark Chocolate", "Roasted Almond", "Velvet Caramel" },
                AvailableGrinds = defaultGrinds,
                ImageUrl = "/assets/estate-aroma.jpg",
                Badge = "AAA Grade Seeds",
                Rating = 4.9m,
                ReviewsCount = 248,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "250 g", Price = 210, Mrp = 310, Sku = "BNB-EA-250G" },
                    new() { Weight = "500 g", Price = 390, Mrp = 560, Sku = "BNB-EA-500G" },
                    new() { Weight = "1 kg", Price = 740, Mrp = 1080, Sku = "BNB-EA-1KG" },
                    new() { Weight = "20 g Trial", Price = 10, Mrp = 20, Sku = "BNB-EA-20G-TRIAL" }
                }
            };

            var p2 = new Product
            {
                Name = "Brew and Bunch Classic Filter Coffee Powder",
                Slug = "brew-bunch-classic-70-30",
                Subtitle = "Coffee 70% + Chicory 30% · Rich & Strong Filter Coffee",
                Description = "Crafted for true South Indian filter coffee lovers who want a bold morning wake-up cup and say bye-bye to sleep.",
                Category = "signature",
                RoastLevel = "Dark Roast",
                Elevation = "3,800 - 4,200 ft",
                Origin = "South India Estates · Same-Day Bangalore",
                BlendRatio = "Coffee 70% + Chicory 30%",
                Notes = new List<string> { "Bold Roast", "Caramelized Sugar", "Rich Aroma" },
                AvailableGrinds = defaultGrinds,
                ImageUrl = "/assets/classic-7030.jpg",
                Badge = "Bestseller · ₹350",
                Rating = 4.9m,
                ReviewsCount = 312,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "500 g", Price = 350, Mrp = 499, Sku = "BNB-CL-500G" },
                    new() { Weight = "250 g", Price = 190, Mrp = 270, Sku = "BNB-CL-250G" },
                    new() { Weight = "1 kg", Price = 660, Mrp = 950, Sku = "BNB-CL-1KG" }
                }
            };

            var p3 = new Product
            {
                Name = "Brew and Bunch Iyer Filter Coffee Powder",
                Slug = "brew-bunch-iyer-blend",
                Subtitle = "Traditional South Indian Temple-Style Reserve",
                Description = "Our heritage Iyer roast crafted for authentic brass-filter decoctions with deep roasted sweetness and rich body.",
                Category = "signature",
                RoastLevel = "Medium-Dark Roast",
                Elevation = "4,200 ft",
                Origin = "Highland Estate Reserve, Karnataka",
                BlendRatio = "Signature Traditional Iyer Roast",
                Notes = new List<string> { "Toasted Cocoa", "Spiced Jaggery", "Silky Crema" },
                AvailableGrinds = defaultGrinds,
                ImageUrl = "/assets/iyer-blend.jpg",
                Badge = "Heritage Reserve",
                Rating = 5.0m,
                ReviewsCount = 186,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "500 g", Price = 450, Mrp = 620, Sku = "BNB-IY-500G" },
                    new() { Weight = "250 g", Price = 240, Mrp = 340, Sku = "BNB-IY-250G" },
                    new() { Weight = "1 kg", Price = 860, Mrp = 1190, Sku = "BNB-IY-1KG" }
                }
            };

            var p4 = new Product
            {
                Name = "Brew and Bunch Black Coffee Dip Bags",
                Slug = "brew-bunch-black-coffee-dip-bags",
                Subtitle = "Single-Serve Steep Sachets · Steep in 3 Mins, Zero Machine",
                Description = "Freshly ground 100% pure coffee sealed in convenient single-serve dip bags.",
                Category = "cold-brew",
                RoastLevel = "Medium Roast",
                Elevation = "4,200 ft",
                Origin = "Single-Origin Estate Lots",
                BlendRatio = "100% Pure Roasted Coffee",
                Notes = new List<string> { "Dark Cocoa", "Clean Finish", "Zero Bitterness" },
                AvailableGrinds = new List<string> { "French Press / Cold Brew (Coarse)" },
                ImageUrl = "/assets/dip-bags.jpg",
                Badge = "Dip & Sip",
                Rating = 4.9m,
                ReviewsCount = 142,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "Box of 10 Bags", Price = 199, Mrp = 280, Sku = "BNB-DIP-10" },
                    new() { Weight = "Box of 20 Bags", Price = 375, Mrp = 520, Sku = "BNB-DIP-20" },
                    new() { Weight = "Trial Pack (2 Bags)", Price = 50, Mrp = 80, Sku = "BNB-DIP-2" }
                }
            };

            var p5 = new Product
            {
                Name = "Brew and Bunch 100% Pure Arabica Estate",
                Slug = "brew-bunch-pure-arabica",
                Subtitle = "100% Pure Arabica · Zero Chicory · Shade-Grown",
                Description = "Crafted for coffee purists who love clean black coffee, French Press, Moka Pot, or delicate milk brews.",
                Category = "pure-arabica",
                RoastLevel = "Medium Roast",
                Elevation = "4,300 - 4,600 ft",
                Origin = "Western Ghats Shade Estates",
                BlendRatio = "100% Pure AAA Arabica",
                Notes = new List<string> { "Cacao Nibs", "Roasted Hazelnut", "Honey Finish" },
                AvailableGrinds = defaultGrinds,
                ImageUrl = "/assets/trio-studio.jpg",
                Badge = "100% Pure Coffee",
                Rating = 4.9m,
                ReviewsCount = 164,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "250 g", Price = 260, Mrp = 380, Sku = "BNB-ARAB-250G" },
                    new() { Weight = "500 g", Price = 480, Mrp = 699, Sku = "BNB-ARAB-500G" },
                    new() { Weight = "1 kg", Price = 890, Mrp = 1320, Sku = "BNB-ARAB-1KG" }
                }
            };

            var p6 = new Product
            {
                Name = "Brew and Bunch AAA Grade Specialty Nuggets",
                Slug = "brew-bunch-aaa-specialty-nuggets",
                Subtitle = "Extra Bold Screen 19 Beans · Master Roaster Selection",
                Description = "Uniform extra-bold AAA coffee seeds slow-roasted to highlight baker's chocolate and roasted pecans.",
                Category = "specialty",
                RoastLevel = "Medium-Dark Roast",
                Elevation = "4,400 ft",
                Origin = "High-Altitude Karnataka Estates",
                BlendRatio = "100% Hand-Sorted AAA Grade Seeds",
                Notes = new List<string> { "Dark Cocoa", "Spiced Maple", "Roasted Pecans" },
                AvailableGrinds = defaultGrinds,
                ImageUrl = "/assets/nature-banner.jpg",
                Badge = "Specialty Grade AAA",
                Rating = 5.0m,
                ReviewsCount = 96,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "250 g", Price = 290, Mrp = 420, Sku = "BNB-AAA-250G" },
                    new() { Weight = "500 g", Price = 540, Mrp = 790, Sku = "BNB-AAA-500G" },
                    new() { Weight = "1 kg", Price = 990, Mrp = 1490, Sku = "BNB-AAA-1KG" }
                }
            };

            var p7 = new Product
            {
                Name = "Brew and Bunch Buy-2 Family Pack + Dip Bags",
                Slug = "brew-bunch-trio-combo-pack",
                Subtitle = "2 × 500g Pouches + Complimentary Black Coffee Dip Bags",
                Description = "Includes two 500g nitrogen-flushed aroma-lock pouches (Estate Aroma 80:20 + Classic 70:30) plus complimentary Black Coffee Dip Bags worth ₹50.",
                Category = "combos",
                RoastLevel = "Medium-Dark Roast",
                Elevation = "4,000 ft",
                Origin = "Karnataka Highlands · Bangalore Dispatch",
                BlendRatio = "80:20 Estate Aroma + 70:30 Classic",
                Notes = new List<string> { "Dark Chocolate", "Smooth Cream", "Roasted Nut" },
                AvailableGrinds = defaultGrinds,
                ImageUrl = "/assets/trio-studio.jpg",
                Badge = "Free Dip Bags Inside",
                Rating = 5.0m,
                ReviewsCount = 224,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "1 kg (2 × 500g + Gift)", Price = 710, Mrp = 1099, Sku = "BNB-FAM-1KG" },
                    new() { Weight = "2 kg (4 × 500g + Gift)", Price = 1360, Mrp = 2150, Sku = "BNB-FAM-2KG" }
                }
            };

            var p8 = new Product
            {
                Name = "Brew and Bunch Brass Filter & Davara Set + 500g Coffee",
                Slug = "brew-bunch-brass-filter-set-combo",
                Subtitle = "Authentic Pure Brass Brewing Set + Estate Aroma 500g",
                Description = "Heavy-gauge pure polished brass traditional South Indian drip filter, brass davara & tumbler + 500g Estate Aroma 80:20.",
                Category = "combos",
                RoastLevel = "Medium-Dark Roast",
                Elevation = "4,100 ft",
                Origin = "Bangalore & Karnataka Craft",
                BlendRatio = "Brass Kit + 80:20 Blend",
                Notes = new List<string> { "Traditional Heritage", "Pure Heavy Brass", "Gift Ready" },
                AvailableGrinds = new List<string> { "South Indian Filter (Medium-Fine)", "Whole Beans" },
                ImageUrl = "/assets/brass-filter.jpg",
                Badge = "Heritage Gift Box",
                Rating = 4.9m,
                ReviewsCount = 78,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "Kit + 500g Coffee", Price = 1290, Mrp = 1899, Sku = "BNB-BRASS-500G" },
                    new() { Weight = "Kit + 1kg Coffee", Price = 1590, Mrp = 2399, Sku = "BNB-BRASS-1KG" }
                }
            };

            var p9 = new Product
            {
                Name = "Brew and Bunch Freeze-Dried Instant Coffee",
                Slug = "brew-bunch-instant-coffee",
                Subtitle = "100% Pure Arabica Crystals · Ready in 10 Seconds",
                Description = "Micro-ground freeze-dried crystals crafted from shade-grown Arabica.",
                Category = "instant",
                RoastLevel = "Medium Roast",
                Elevation = "4,100 ft",
                Origin = "Karnataka Estate Reserve",
                BlendRatio = "100% Pure Freeze-Dried Arabica",
                Notes = new List<string> { "Velvet Cocoa", "Roasted Hazelnut", "Clean Finish" },
                AvailableGrinds = new List<string> { "Whole Beans" },
                ImageUrl = "/assets/instant-jar.jpg",
                Badge = "Instant Gold",
                Rating = 4.8m,
                ReviewsCount = 118,
                Variants = new List<ProductVariant>
                {
                    new() { Weight = "100 g Glass Jar", Price = 285, Mrp = 420, Sku = "BNB-INST-100G" },
                    new() { Weight = "200 g Refill Pouch", Price = 495, Mrp = 750, Sku = "BNB-INST-200G" }
                }
            };

            var allCatalog = new[] { p1, p2, p3, p4, p5, p6, p7, p8, p9 };
            var existingSlugs = db.Products.Select(p => p.Slug).ToHashSet();
            var missing = allCatalog.Where(p => !existingSlugs.Contains(p.Slug)).ToList();
            if (missing.Count > 0)
            {
                db.Products.AddRange(missing);
                db.SaveChanges();
            }
        }

        public static void SeedDemoAnalytics(AppDbContext db)
        {
            if (db.Orders.Count() <= 1)
            {
                var now = DateTime.UtcNow;
                var demoOrders = new List<Order>
                {
                    new()
                    {
                        OrderNumber = "BNB-104218",
                        CustomerName = "Ananya Deshpande",
                        CustomerEmail = "ananya.blr@example.com",
                        CustomerPhone = "9845011223",
                        ShippingAddressJson = "{\"fullName\":\"Ananya Deshpande\",\"city\":\"Bengaluru\",\"state\":\"Karnataka\",\"pincode\":\"560038\",\"flatHouse\":\"14 Indiranagar\",\"streetArea\":\"100 Feet Road\"}",
                        Subtotal = 740,
                        Discount = 110,
                        ShippingFee = 0,
                        CouponCode = "FIRSTSIP",
                        Total = 630,
                        PaymentMethod = "razorpay",
                        PaymentStatus = "Paid",
                        RazorpayPaymentId = "pay_demo_104218",
                        OrderStatus = "Delivered",
                        CourierPartner = "Bangalore Same-Day",
                        EstimatedDeliveryDate = "Today (Same-Day Bangalore Delivery)",
                        CreatedAt = now.AddDays(-4),
                        Items = new List<OrderItem>
                        {
                            new() { Name = "Brew and Bunch Estate Aroma Filter Coffee", Weight = "500 g", Grind = "South Indian Filter (Medium-Fine)", Price = 390, Mrp = 560, Quantity = 1, ImageUrl = "/assets/estate-aroma.jpg" },
                            new() { Name = "Brew and Bunch Classic Filter Coffee Powder", Weight = "500 g", Grind = "South Indian Filter (Medium-Fine)", Price = 350, Mrp = 499, Quantity = 1, ImageUrl = "/assets/classic-7030.jpg" }
                        }
                    },
                    new()
                    {
                        OrderNumber = "BNB-104255",
                        CustomerName = "Karthik Subramanian",
                        CustomerEmail = "karthik.s@example.com",
                        CustomerPhone = "9880144556",
                        ShippingAddressJson = "{\"fullName\":\"Karthik Subramanian\",\"city\":\"Bengaluru\",\"state\":\"Karnataka\",\"pincode\":\"560011\",\"flatHouse\":\"22B Jayanagar\",\"streetArea\":\"4th Block\"}",
                        Subtotal = 900,
                        Discount = 170,
                        ShippingFee = 0,
                        Total = 900,
                        PaymentMethod = "razorpay",
                        PaymentStatus = "Paid",
                        RazorpayPaymentId = "pay_demo_104255",
                        OrderStatus = "Dispatched from Bangalore",
                        CourierPartner = "Delhivery",
                        TrackingNumber = "DLV992817412",
                        EstimatedDeliveryDate = "Today (Same-Day Bangalore Delivery)",
                        CreatedAt = now.AddDays(-3),
                        Items = new List<OrderItem>
                        {
                            new() { Name = "Brew and Bunch Iyer Filter Coffee Powder", Weight = "500 g", Grind = "South Indian Filter (Medium-Fine)", Price = 450, Mrp = 620, Quantity = 2, ImageUrl = "/assets/iyer-blend.jpg" }
                        }
                    },
                    new()
                    {
                        OrderNumber = "BNB-104289",
                        CustomerName = "Meenakshi Iyer",
                        CustomerEmail = "meenakshi.chn@example.com",
                        CustomerPhone = "9840177889",
                        ShippingAddressJson = "{\"fullName\":\"Meenakshi Iyer\",\"city\":\"Chennai\",\"state\":\"Tamil Nadu\",\"pincode\":\"600004\",\"flatHouse\":\"9 Luz Corner\",\"streetArea\":\"Mylapore\"}",
                        Subtotal = 1290,
                        Discount = 609,
                        ShippingFee = 0,
                        Total = 1290,
                        PaymentMethod = "razorpay",
                        PaymentStatus = "Paid",
                        RazorpayPaymentId = "pay_demo_104289",
                        OrderStatus = "Out for Delivery",
                        CourierPartner = "Shiprocket",
                        TrackingNumber = "SR774829104",
                        EstimatedDeliveryDate = "2–3 Business Days",
                        CreatedAt = now.AddDays(-2),
                        Items = new List<OrderItem>
                        {
                            new() { Name = "Brew and Bunch Brass Filter & Davara Set + 500g Coffee", Weight = "Kit + 500g Coffee", Grind = "South Indian Filter (Medium-Fine)", Price = 1290, Mrp = 1899, Quantity = 1, ImageUrl = "/assets/brass-filter.jpg" }
                        }
                    },
                    new()
                    {
                        OrderNumber = "BNB-104312",
                        CustomerName = "Raghavendra Kulkarni",
                        CustomerEmail = "raghav.mys@example.com",
                        CustomerPhone = "9900233445",
                        ShippingAddressJson = "{\"fullName\":\"Raghavendra Kulkarni\",\"city\":\"Mysuru\",\"state\":\"Karnataka\",\"pincode\":\"570001\",\"flatHouse\":\"18 Saraswathipuram\",\"streetArea\":\"Main Road\"}",
                        Subtotal = 549,
                        Discount = 150,
                        ShippingFee = 0,
                        Total = 549,
                        PaymentMethod = "cod",
                        PaymentStatus = "Pending",
                        OrderStatus = "Roasting & Packing",
                        EstimatedDeliveryDate = "2–4 Business Days",
                        CreatedAt = now.AddDays(-1),
                        Items = new List<OrderItem>
                        {
                            new() { Name = "Brew and Bunch Classic Filter Coffee Powder", Weight = "500 g", Grind = "South Indian Filter (Medium-Fine)", Price = 350, Mrp = 499, Quantity = 1, ImageUrl = "/assets/classic-7030.jpg" },
                            new() { Name = "Brew and Bunch Black Coffee Dip Bags", Weight = "Box of 10 Bags", Grind = "French Press / Cold Brew (Coarse)", Price = 199, Mrp = 280, Quantity = 1, ImageUrl = "/assets/dip-bags.jpg" }
                        }
                    }
                };
                db.Orders.AddRange(demoOrders);
                db.SaveChanges();
            }

            if (!db.Inquiries.Any())
            {
                db.Inquiries.AddRange(
                    new Inquiry
                    {
                        Type = "franchise",
                        FullName = "Arjun Gowda",
                        Email = "arjun.gowda@example.com",
                        Phone = "9739691331",
                        CompanyOrCity = "Bengaluru (HSR Layout)",
                        State = "Karnataka",
                        PlanOrVolume = "Brew and Bunch Express Café (₹9.5L – ₹13L)",
                        Message = "Interested in opening an Express Café near HSR Sector 2 commercial hub.",
                        Status = "New",
                        CreatedAt = DateTime.UtcNow.AddDays(-2)
                    },
                    new Inquiry
                    {
                        Type = "wholesale",
                        FullName = "Neha Bhat",
                        Email = "procurement@techcafe-blr.example.com",
                        Phone = "9886011224",
                        CompanyOrCity = "Koramangala Tech Park Pantry",
                        State = "Karnataka",
                        PlanOrVolume = "50 – 200 kg / month",
                        Message = "Looking for weekly Estate Aroma 80:20 & Black Coffee Dip Bags supply for 400 employees.",
                        Status = "Contacted",
                        CreatedAt = DateTime.UtcNow.AddDays(-1)
                    },
                    new Inquiry
                    {
                        Type = "contact",
                        FullName = "Vikram Rao",
                        Email = "vikram.rao@example.com",
                        Phone = "9980155667",
                        CompanyOrCity = "Bengaluru",
                        State = "Karnataka",
                        PlanOrVolume = "Corporate Diwali/New Year Hampers",
                        Message = "Need 50 gift hampers with Estate Aroma 500g + Black Coffee Dip Bags.",
                        Status = "New",
                        CreatedAt = DateTime.UtcNow.AddHours(-6)
                    }
                );
                db.SaveChanges();
            }
        }
    }
}
