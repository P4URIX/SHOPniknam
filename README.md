[index.html](https://github.com/user-attachments/files/24062998/index.html)
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>فروشگاه کفش نیکنام</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <!-- هدر -->
    <header>
        <div class="logo">SHOPniknam</div>
        <nav>
            <a href="#products">محصولات</a>
            <a href="#about">درباره ما</a>
            <a href="#contact">تماس</a>
        </nav>

        <div class="cart-icon" onclick="toggleCart()">
            🛒 <span id="cart-count">0</span>
        </div>
    </header>

    <!-- سبد خرید -->
    <div id="cart-box" class="cart-box">
        <h3>سبد خرید</h3>
        <ul id="cart-items"></ul>
        <p id="total-price">جمع: 0 تومان</p>

        <button class="print-btn" onclick="printInvoice()">چاپ فاکتور</button>
        <button class="close-btn" onclick="toggleCart()">بستن</button>

    </div>

    <!-- بنر -->
    <section class="hero">
        <h1>فروشگاه انلاین کفش نیکنام مدرسه سعیدی</h1>
        <p>بهترین کیفیت حال حاضر در ایران کفش های داخلی و خارجی</p>
        <a href="#products" class="btn">مشاهده محصولات</a>
    </section>

    <!-- محصولات -->
    <section id="products" class="products">
        <h2>محصولات ما</h2>
        <div class="product-container">

            <div class="product-card">
                <img src="img/moka.jpg" alt="کفش ورزشی">
                <h3>کفش جردن مدل موکا وارداتی</h3>
                <p class="price">4/500/000</p>
                <button onclick="addToCart(' موکا ', 45000000)">افزودن به سبد</button>
            </div>

            <div class="product-card">
                <img src="img/shikago.jpg" alt="کفش اسپرت">
                <h3>کفش جردن مدل شیکاگو وارداتی</h3>
                <p class="price">3/000/000</p>
                <button onclick="addToCart('شیکاگو', 3000000)">افزودن به سبد</button>
            </div>

            <div class="product-card">
                <img src="img/tn.jpg" alt="کفش روزمره">
                <h3>کفش مدل TN وارداتی</h3>
                <p class="price">3/500/000</p>
                <button onclick="addToCart('TN ', 3500000)">افزودن به سبد</button>
            </div>
            <div class="product-card">
                <img src="img/tn.jpg" alt="کفش روزمره">
                <h3>کفش مدل TN وارداتی</h3>
                <p class="price">3/500/000</p>
                <button onclick="addToCart('TN', 3500000)">افزودن به سبد</button>
            </div>
            <div class="product-card">
                <img src="img/shikago.jpg" alt="کفش اسپرت">
                <h3>کفش جردن مدل شیکاگو وارداتی</h3>
                <p class="price">3/000/000</p>
                <button onclick="addToCart('شیکاگو', 3000000)">افزودن به سبد</button>
            </div>
            <div class="product-card">
                <img src="img/moka.jpg" alt="کفش ورزشی">
                <h3>جفش جردن مدل موکا وارداتی</h3>
                <p class="price">4/500/000</p>
                <button onclick="addToCart('موکا', 45000000)">افزودن به سبد</button>
            </div>
            <div class="product-card">
                <img src="img/tn.jpg" alt="کفش روزمره">
                <h3>کفش مدل TN وارداتی</h3>
                <p class="price">3/500/000</p>
                <button onclick="addToCart('TN', 3500000)">افزودن به سبد</button>
            </div>

             <div class="product-card">
                <img src="img/moka.jpg" alt="کفش ورزشی">
                <h3>جفش جردن مدل موکا وارداتی</h3>
                <p class="price">4/500/000</p>
                <button onclick="addToCart('موکا', 45000000)">افزودن به سبد</button>
            </div>
            
             <div class="product-card">
                <img src="img/moka.jpg" alt="کفش ورزشی">
                <h3>جفش جردن مدل موکا وارداتی</h3>
                <p class="price">4/500/000</p>
                <button onclick="addToCart('موکا', 45000000)">افزودن به سبد</button>
            </div>


             <div class="product-card">
                <img src="img/shikago.jpg" alt="کفش اسپرت">
                <h3>کفش جردن مدل شیکاگو وارداتی</h3>
                <p class="price">3/000/000</p>
                <button onclick="addToCart('شیکاگو', 3000000)">افزودن به سبد</button>
            </div>
            <div class="product-card">
                <img src="img/shikago.jpg" alt="کفش اسپرت">
                <h3>کفش جردن مدل شیکاگو وارداتی</h3>
                <p class="price">3/000/000</p>
                <button onclick="addToCart('شیکاگو', 3000000)">افزودن به سبد</button>
            </div>
             <div class="product-card">
                <img src="img/tn.jpg" alt="کفش روزمره">
                <h3>کفش مدل TN وارداتی</h3>
                <p class="price">3/500/000</p>
                <button onclick="addToCart('TN', 3500000)">افزودن به سبد</button>
            </div>




        </div>
    </section>

    <!-- درباره ما -->
    <section id="about" class="about">
        <h2>درباره ما</h2>
        <p>
            فروشگاه کفش ما با ارائه بهترین برندهای ایرانی و خارجی تلاش می‌کند 
    
            تا تجربه‌ای عالی از خرید آنلاین را برای شما فراهم کند.
            فروشگاه نیکنام همه روزه در تلاشه تا با کیفیت ترین کار هارو به شما با بهترین قیمت بدهد 
            امیدوارم از خرید در سایت نیکنام راضی باشید
            ادرس خرید حضوری : خیابان مهدی مهدی 14 روبروی پارک مدرسه سعیدی 
        </p>
    </section>

    <!-- تماس -->
    <section id="contact" class="contact">
        <h2>تماس با ما</h2>
        <p>ایمیل: support@niknam103.com</p>
        <p>شماره تماس:099392200293-</p>
    </section>

    <footer>
        <p>© 2025 تمام حقوق محفوظ است | فروشگاه کفش نیکنام </p>
    </footer>

    <script src="script.js"></script>
</body>
</html>
echo "# SHOPniknam" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/P4URIX/SHOPniknam.git
git push -u origin main
git remote add origin https://github.com/P4URIX/SHOPniknam.git
git branch -M main
git push -u origin main
