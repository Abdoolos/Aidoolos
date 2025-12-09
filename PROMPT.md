# وصف الموقع المطلوب

اكتب هنا وصف الموقع الذي تريد إنشاءه...

## التفاصيل

- 
- 
- 

## الألوان المفضلة

- 

## أي ملاحظات إضافية

- 
Create a modern Norwegian portfolio website using React.js with the following EXACT specifications:

## PROJECT OVERVIEW
Build a neural network-themed portfolio website in Norwegian language that showcases expertise in UX Design, Deep Learning, and AI Tools development. The design should be heavily inspired by warp.dev's modern aesthetic with grayscale color palette.

## COLOR SYSTEM (CRITICAL - EXACT VALUES)
Primary Colors:
- Pure White: #FAFAFA (main background)
- Light Gray: #E5E5E5 (secondary backgrounds)
- Medium Gray: #9CA3AF (text, borders)
- Dark Gray: #1F2937 (headings, primary text)
- Near Black: #111827 (accent text)
- Accent Blue-Gray: #60A5FA (interactive elements, links, hover states)

Gradient Definitions:
- Hero Gradient: linear-gradient(135deg, #FAFAFA 0%, #E5E5E5 100%)
- Card Gradient: linear-gradient(180deg, #FFFFFF 0%, #F3F4F6 100%)
- Neural Line Gradient: linear-gradient(90deg, #9CA3AF 0%, #60A5FA 50%, #9CA3AF 100%)

## HERO SECTION - NEURAL NETWORK CENTER
Layout:
- Full viewport height (100vh)
- Centered content with flexbox
- Animated background with particle system

Personal Image:
- Size: 120x120px square
- Border-radius: 16px
- Position: Center as main neural network node
- Box-shadow: 0 8px 32px rgba(31, 41, 55, 0.15)
- Subtle glow effect: 0 0 40px rgba(96, 165, 250, 0.3)

Neural Network Animation:
- Create 3 primary nodes around the personal image representing: "UX Design", "Deep Learning", "AI Utvikling"
- Animated connecting lines with flowing particles (like data signals)
- Lines should pulse with gradient animation (2s duration, ease-in-out)
- Particles move along paths using CSS keyframes or Framer Motion
- On hover over any node: scale(1.1), show tooltip with Norwegian description

Text Elements:
- Main heading (Norwegian): Large, bold, #1F2937
- Subtitle with typewriter effect showing roles
- Call-to-action button with glass morphism effect

## ANIMATIONS & INTERACTIONS (BASED ON WARP.DEV)
Scroll Animations:
- Parallax scrolling for background elements
- Neural network transforms into project cards on scroll
- Use Intersection Observer API for trigger points
- Smooth transitions: transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1)

Cursor Trail Effect:
- Custom cursor with particle trail following mouse movement
- Particles fade out after 0.5s
- Color: rgba(96, 165, 250, 0.6)

Micro-interactions:
- Buttons: Scale on hover (1.05), subtle gradient shift
- Cards: Lift effect with shadow increase on hover
- Links: Underline animation from left to right
- Form inputs: Border glow on focus using accent color

Page Transitions:
- Smooth morphing animations between sections
- Fade + slide combinations (translateY: -20px → 0)

## PROJECTS SECTION
Project Cards:
- Grid layout: 3 columns on desktop, 1 on mobile
- Each card shows project screenshot with overlay
- Overlay Effect: Wireframe neural network pattern appears on hover
- Progressive image loading: Start blurry, sharpen (like neural training)
- Image treatment: Duotone filter (grayscale + accent color blend)

Card Structure:
- Project image (800x600px aspect ratio)
- Title in Norwegian
- Tech stack tags with pill-shaped badges
- Brief description (2-3 lines)
- "Se Prosjekt" button

## INTERACTIVE AI DEMO SECTION
Create a live mini-tool section:
- Example: Simple text analyzer or color palette generator
- Users can interact directly on the page
- Real-time feedback with animations
- Demonstrates AI/UX capabilities
- Norwegian language interface

## SKILLS VISUALIZATION
Instead of boring lists, create:
- Animated skill bars that "train" on scroll (0% → actual percentage)
- Progress bars styled like neural network training accuracy
- Labels in Norwegian: "UX Design", "Deep Learning", "React/Next.js", etc.

## RESPONSIVE DESIGN
Breakpoints:
- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

Mobile Adjustments:
- Stack neural network nodes vertically
- Reduce animation complexity for performance
- Touch-friendly button sizes (min 44x44px)

## TECHNICAL REQUIREMENTS
Framework & Libraries:
- React.js 18+
- Framer Motion for animations
- React Intersection Observer for scroll triggers
- Three.js (optional) for 3D neural network depth
- Tailwind CSS for utility classes

Performance:
- Lazy load images with WebP format
- Code splitting for sections
- Optimize animations for 60fps
- Use CSS transforms over position changes

Accessibility:
- Semantic HTML5 tags
- ARIA labels in Norwegian
- Keyboard navigation support
- Prefers-reduced-motion media query support

## SECTIONS TO INCLUDE (IN ORDER)
1. Hero with Neural Network
2. Om Meg (About) - Brief intro in Norwegian
3. Ferdigheter (Skills) - Animated visualization
4. Prosjekter (Projects) - Card grid with filters
5. Interaktiv AI Demo - Live tool demonstration
6. Kontakt (Contact) - Form with validation

## TYPOGRAPHY
Fonts:
- Headings: Inter or Manrope (bold, 600-700 weight)
- Body: Inter (regular, 400-500 weight)
- Code/Tech: JetBrains Mono

Sizes:
- H1: 3.5rem (mobile: 2.5rem)
- H2: 2.5rem (mobile: 2rem)
- Body: 1rem
- Small: 0.875rem

## SPECIFIC ANIMATION DETAILS
Neural Signal Flow:
- Create SVG paths between nodes
- Animate small circles (data points) along paths
- Use stroke-dashoffset animation
- Speed: 3-5 seconds per cycle
- Direction: From center outward

Particle System:
- 50-100 particles in background
- Subtle movement (translate ±20px randomly)
- Opacity: 0.1-0.3
- Size: 2-4px dots
- Connection lines appear when particles are close (<150px)

## CONTENT PLACEHOLDERS (NORWEGIAN)
Use these Norwegian texts:
- Hero: "Jeg bygger intelligente løsninger som kombinerer UX-design og AI"
- About: "Med erfaring i UX-design, dyp læring, og AI-verktøy utvikling..."
- CTA: "Se Mine Prosjekter", "Kontakt Meg", "Last Ned CV"

## DEPLOYMENT OPTIMIZATION
- Build for production with optimizations
- Generate sitemap
- Meta tags for SEO (Norwegian keywords)
- Open Graph tags for social sharing
- Favicon with neural network icon

## FINAL NOTES
- All text must be in Norwegian (Bokmål)
- Follow warp.dev's clean, modern aesthetic closely
- Animations should be smooth but not overwhelming
- Maintain consistent spacing (8px grid system)
- Test all interactions on mobile devices
- Ensure all images have alt text in Norwegian

DO NOT write any code yourself - generate the complete React application with all components, styles, and animations based on these specifications.
) برومبت الخط النابض بين الصور الأربع

استخدم هذا النص:

    أضف إلى قسم عرض الصور الأربعة (pr1, pr2, pr3, pr4) طبقة تفاعلية تحتوي على "خط نابض مضيء" يمر بين الصور على التوالي، دون أن أكتب أي كود بنفسي، ليقوم النظام بإنشاء/تعديل الكود اللازم بالكامل:

        الصور مرتبة في شبكة 2×2 كالتالي:

            أعلى يسار: pr1 (قبل – حملات عشوائية)

            أعلى يمين: pr2 (قبل – Funnel ضعيف)

            أسفل يسار: pr3 (بعد – AI Agent ذكي)

            أسفل يمين: pr4 (بعد – نتائج قوية)

        المطلوب إنشاء خط متوهج نابض (glowing animated path) يبدأ من الصورة pr1 ويمر بالتسلسل:

            من منتصف الحافة اليمنى لصورة pr1 → إلى منتصف الحافة اليسرى لصورة pr2

            من أسفل pr2 (منتصف الحافة السفلية) → إلى أعلى pr3 (منتصف الحافة العلوية)

            من منتصف الحافة اليمنى لصورة pr3 → إلى منتصف الحافة اليسرى لصورة pr4

        مواصفات الخط:

            لون أساسي: أزرق-رمادي #60A5FA مع توهج خفيف حوله

            سماكة الخط: رفيعة إلى متوسطة (حوالي 2–3px بصرياً)

            الخط ليس مستقيماً تماماً، بل يحتوي على انحناءات ناعمة (curved path) تعطي إحساس تدفق الطاقة بين الصور

            يُضاف فوق الصور (layer فوقها) دون أن يغطي محتواها بشكل مزعج

        الأنيميشن المطلوب:

            الخط نفسه ثابت، لكن هناك "نبضة ضوئية" (pulse) أو "نقطة مضيئة" تتحرك على طول المسار من pr1 → pr2 → pr3 → pr4 في حلقة مستمرة

            سرعة الحركة متوسطة، بحيث تكمل دورة كاملة خلال 3–4 ثوانٍ تقريباً

            عند مرور النبضة قرب كل صورة:

                تزداد إضاءة الصورة قليلاً أو يكبر الـ shadow بشكل لطيف لجزء من الثانية، لتعطي إحساس أن الطاقة/المعلومة تنتقل بينها

            الأنيميشن يجب أن يكون سلس (easing لطيف) ومناسب لأداء جيد

        التفاعل مع السكرول:

            يبدأ الأنيميشن فقط عندما يظهر قسم الصور الأربعة في الشاشة (on scroll into view)

            عندما يخرج القسم من الشاشة، يمكن إيقاف الأنيميشن أو تخفيفه للحفاظ على الأداء

        التفاعل مع الـ hover:

            عند تمرير المؤشر فوق أي صورة:

                تتوقف النبضة مؤقتاً عند تلك الصورة

                يمكن تكبير الصورة بنسبة بسيطة (scale 1.03–1.05) مع توهج خفيف حول الإطار

            عند خروج المؤشر، تكمل النبضة مسارها الطبيعي

        تأكد من:

            الحفاظ على نظام الألوان الرمادي/الأبيض/الأزرق الحالي في التصميم

            أن الخط متجاوب (responsive) ويعمل جيداً على الشاشات الصغيرة، مع تعديل المسار إذا تغيّر ترتيب الصور على الموبايل

            أن كل ذلك يُنفَّذ عن طريق تعديل مكونات الواجهة/الستيلات مباشرة دون حاجة مني لكتابة الكود بنفسي، فقط نفِّذ التغييرات بناءً على هذا الوصف.

2) برومبت لكتابة شرح التجربة تحت الصور

استخدم هذا النص كبرومبت للنص التفسيري:

    أضف تحت شبكة الصور الأربعة (pr1–pr4) فقرة نصية تشرح تجربة الـ AI Marketing Agent بشكل قصير وواضح، بنمط نص احترافي وحديث، مع ترجمة/صياغة بالنرويجي (Bokmål)، مع الحفاظ على أسلوب البورتفوليو الحالي:

        المطلوب فقرتان قصيرتان بالنرويجي:

            الفقرة الأولى تشرح "الوضع قبل":

                حملات تسويقية عامة

                استهداف ضعيف

                تكلفة اكتساب عميل عالية

                Funnel فيه تسرب كبير

            الفقرة الثانية تشرح "الوضع بعد" مع AI Agent:

                تحليل بيانات المستخدمين وسلوكهم

                تقسيم ذكي للجمهور (segments)

                تحسين تلقائي للحملات والميزانيات

                زيادة في التحويل وتقليل الـ CPA وتحسين LTV

        اجعل النص مختصراً ومؤثراً، يشبه case study:

            مثال على أسلوب النص (لا تنسخه حرفياً، فقط التزم بالروح):

                قبل: “Vi kjørte generelle kampanjer med høye kostnader og lite innsikt i hvilke brukere som faktisk konverterte.”

                بعد: “Etter at AI-agenten ble trent på historiske data og brukeratferd, kunne vi målrette kampanjer mot de mest verdifulle segmentene og optimalisere hele markedsføringsreisen.”

        أسلوب التنسيق:

            عنوان صغير فوق الفقرة:
            “AI-Markedsføringsagent – Før og Etter”

            ثم فقرتان قصيرتان بنص عادي

            يمكن إبراز الأرقام بشكل طفيف (مثل +200% konvertering, -40% CPA, 4.2x ROAS)

        اجعل النص بالنرويجي فقط في الواجهة، بدون ترجمة عربية ظاهرة، لكن احرص أن يُفهَم أنه يربط بصرياً بين الصور الأربعة والقصة:

            الصورة 1 + 2 = før

            الصورة 3 + 4 = etter

        أضف تحت الفقرات سطرًا قصيراً جداً يلخّص التجربة كـ “One-liner”:

            شيء مثل:
            “Fra generelle kampanjer til en selvoptimaliserende AI-drevet markedsføringsmaskin