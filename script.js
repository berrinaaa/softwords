document.addEventListener('DOMContentLoaded', function () {

    // FUNGSI PINDAH SCENE
    function goToScene(sceneId) {
        document.querySelectorAll('.scene').forEach(scene => {
            scene.classList.remove('active');
        });

        const nextScene = document.getElementById(sceneId);
        if (nextScene) {
            nextScene.classList.add('active');
            nextScene.scrollTop = 0;
        }

        if (sceneId === 'scene-4') {
            resetScene4State();
            setTimeout(() => {
                document.getElementById('proposal-plate')?.classList.add('slide-up');
            }, 250);
        }
    }


    // ==========================================
    // SCENE 1: AMPLOP UNDANGAN & KARTU FINE DINING
    // ==========================================
    const openSealBtn = document.getElementById('open-seal-btn');
    const envelope = document.getElementById('envelope');
    const envelopeStage = document.getElementById('envelope-stage');
    const scene1Header = document.getElementById('scene-1-header');
    const scene1Hint = document.getElementById('scene-1-hint');
    const bgMusic = document.getElementById('bg-music');

    let isOpening = false;

    document.getElementById('scene-1')?.classList.add('active');

    function handleOpenEnvelope(event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }

        if (isOpening) return;
        isOpening = true;

        scene1Header?.classList.add('hide-text');
        scene1Hint?.classList.add('hide-text');

        if (bgMusic) {
            bgMusic.play().catch(() => {});
        }

        envelope?.classList.add('is-open');

        setTimeout(() => {
            envelope?.classList.add('card-rising');
            envelopeStage?.classList.add('shifted-down');
        }, 250);

        setTimeout(() => {
            envelope?.classList.add('card-in-front');
        }, 850);

        setTimeout(() => {
            goToScene('scene-2');
        }, 4500);
    }

    if (openSealBtn) {
        openSealBtn.addEventListener('click', handleOpenEnvelope);
        openSealBtn.addEventListener('pointerup', handleOpenEnvelope);
    }


    // ==========================================
    // SCENE 2: 5 POLAROID FOTO BERTUMPUK
    // ==========================================
    const polaroids = document.querySelectorAll('.polaroid');
    const prevBtn = document.getElementById('prev-photo');
    const nextBtn = document.getElementById('next-photo');
    const counter = document.getElementById('photo-counter');
    const dots = document.querySelectorAll('#photo-dots .dot');
    const scene3Btn = document.getElementById('to-scene-3');

    let currentPhoto = 0;
    const visited = new Set([0]);

    function renderPolaroids() {
        const total = polaroids.length;

        polaroids.forEach((card, index) => {
            card.className = 'polaroid';

            if (index === currentPhoto) {
                card.classList.add('active');
            } else if (index === currentPhoto + 1) {
                card.classList.add('stack-next');
            } else if (index === currentPhoto + 2) {
                card.classList.add('stack-next-2');
            }
        });

        if (counter) {
            counter.textContent = `${currentPhoto + 1} / ${total}`;
        }

        if (prevBtn) prevBtn.disabled = currentPhoto === 0;
        if (nextBtn) nextBtn.disabled = currentPhoto === total - 1;

        visited.add(currentPhoto);

        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentPhoto);
            dot.classList.toggle('visited', visited.has(index));
        });

        if (visited.size === total && scene3Btn) {
            scene3Btn.classList.add('show');
        }
    }

    nextBtn?.addEventListener('click', () => {
        if (currentPhoto < polaroids.length - 1) {
            currentPhoto++;
            renderPolaroids();
        }
    });

    prevBtn?.addEventListener('click', () => {
        if (currentPhoto > 0) {
            currentPhoto--;
            renderPolaroids();
        }
    });

    scene3Btn?.addEventListener('click', () => {
        goToScene('scene-3');
        startScene3FastStagger();
    });

    renderPolaroids();


    // ==========================================
    // SCENE 3: 100 THINGS WHY I'M IN LOVE WITH YOU
    // ==========================================
    const reasonsList = document.getElementById('reasons-list');
    const scene3Wrapper = document.getElementById('scene-3');
    const scene4Btn = document.getElementById('to-scene-4');

    const reasonsSample = [
        "You always make me smile every time we talk.",
        "The way your energy shifts when you talk about things you love.",
        "Your messages are my favorite notification to see.",
        "How naturally you make simple chats feel warm.",
        "Your kindness even in the smallest replies.",
        "The calm feeling I get whenever I'm interacting with you.",
        "Your cute choice of words when you're thinking.",
        "How genuine and honest your heart feels through the screen.",
        "The way you listen and read without making me feel rushed.",
        "Simply the fact that it's you.",
        "The warmth in your words that makes everything feel okay.",
        "How you remember the little details from our past conversations.",
        "The way you type my name.",
        "Your resilience when things don't go as planned in our story.",
        "How you always check in just to say hello.",
        "The excitement in your tone when you're genuinely happy.",
        "Your terrible jokes that somehow still make me laugh.",
        "The way you care so deeply about the characters and moments we share.",
        "How comfortable the quiet pauses feel between our messages.",
        "Your passion for the things that matter most to you.",
        "The way you pause and choose your words carefully.",
        "How you effortlessly brighten up my whole mood.",
        "The patience you show even when I'm being stubborn.",
        "Your unique perspective on life and every story we build.",
        "How you inspire me to be more creative and thoughtful.",
        "The playful way you tease me out of nowhere.",
        "Your sweet greetings that instantly turn a bad moment around.",
        "How forgiving and understanding your soul is.",
        "The genuine happiness you show over small surprises.",
        "Your honesty, even when things aren't easy to say.",
        "How you make me feel truly seen and understood.",
        "The gentle way you talk about things that are soft and delicate.",
        "Your adorable sleepy typing late at night.",
        "How graceful you are when handling unexpected twists.",
        "The trust you place in me with your thoughts and imagination.",
        "Your creativity and the effortless way you express yourself.",
        "How you never fail to appreciate the little moments we create.",
        "The unmistakable warmth behind your favorite emojis.",
        "Your comforting words that immediately ease my worries.",
        "How supportive you are of my ideas and wild imagination.",
        "The funny little typing habits that make you uniquely you.",
        "Your courage to stay true to what you believe in.",
        "How you make even random, boring topics feel like an adventure.",
        "The way you notice when my mood changes just from how I text.",
        "Your impeccable taste in playlists, aesthetics, and vibes.",
        "How you carry yourself with such quiet confidence.",
        "The way your stories always pull me right in.",
        "Your curiosity about how things unfold and why people feel the way they do.",
        "How you always manage to find the silver lining.",
        "The way you lift the mood effortlessly without even trying.",
        "Your loyalty to the bonds we've built.",
        "How adorable your reactions are when you're genuinely surprised.",
        "The thoughtful questions you ask during our deep talks.",
        "Your ability to laugh at yourself when things get awkward.",
        "How safe my thoughts feel when I share them with you.",
        "Your effortless charm that always catches me off guard.",
        "Your compassion, even toward fictional strangers.",
        "How you celebrate small wins like they're huge victories.",
        "The peace I feel just knowing you're on the other side of the chat.",
        "Your determination when you set your mind on a plot or a goal.",
        "The cozy atmosphere you bring into every conversation.",
        "The way you always give me your full attention.",
        "Your sincerity in every compliment you write.",
        "How you embrace both your strengths and your flaws.",
        "Your playful curiosity when something catches your eye.",
        "Your lighthearted side that keeps everything fun.",
        "How easy it is to be completely myself whenever I talk to you.",
        "The care and thought you put into everything you share.",
        "Your wisdom beyond what most people expect.",
        "How you turn simple back-and-forth texts into favorite memories.",
        "The way your mood lifts whenever we talk about good food or comfort things.",
        "Your quiet strength when things get complicated.",
        "How sincerely you apologize whenever there's a misunderstanding.",
        "The way you encourage me whenever I start doubting myself.",
        "Your infectious enthusiasm for trying new ideas.",
        "How softly you treat the memories and moments you cherish.",
        "The way you appreciate sunsets, stars, and quiet aesthetics.",
        "Your humility despite how amazing you truly are.",
        "How you always seem to find the exact right words to say.",
        "Your contagious excitement when something goes right.",
        "Your thoughtfulness when sharing songs or quotes that remind you of me.",
        "How you always respect boundaries and give space when needed.",
        "The way you still make time to reply even when you're busy.",
        "Your radiant energy that stands out from everyone else.",
        "How deeply you feel and how beautifully you put emotions into words.",
        "Your love for sharing your current favorite songs.",
        "Your unshakeable empathy for others.",
        "How you never let me feel like I'm talking alone.",
        "The way I can tell you're about to tease me before you even finish typing.",
        "Your authenticity in a space where so many people pretend.",
        "How proud I am to share this little world with you.",
        "The way you turn awkward typos into our favorite inside jokes.",
        "Your soft-hearted nature that makes me want to protect our peace.",
        "How you remind me what genuine warmth feels like.",
        "The way you stay true to your own vibe no matter what.",
        "Your gentle reminders to take a break and rest.",
        "How effortlessly you became my favorite person to talk to.",
        "The way things instantly feel lighter when your name pops up.",
        "Every scenario, memory, and late-night talk we've shared so far.",
        "Because talking to you always feels like coming home."
    ];

    function build100Reasons() {
        if (!reasonsList || reasonsList.children.length > 0) return;

        for (let i = 1; i <= 100; i++) {
            const card = document.createElement('div');
            card.className = 'reason-card';
            const phrase = reasonsSample[(i - 1) % reasonsSample.length];
            const numLabel = String(i).padStart(2, '0');

            card.innerHTML = `
                <span class="reason-number">${numLabel}.</span>
                <p class="reason-text">${phrase}</p>
            `;

            reasonsList.appendChild(card);
        }
    }

    let staggerTimer = null;

    function revealVisibleAndUpcomingCards() {
        const cards = Array.from(document.querySelectorAll('.reason-card'));
        const pending = cards.filter(card => !card.classList.contains('pop-in'));
        if (!pending.length) return;

        clearInterval(staggerTimer);
        let idx = 0;

        staggerTimer = setInterval(() => {
            if (idx >= pending.length) {
                clearInterval(staggerTimer);
                return;
            }
            pending[idx].classList.add('pop-in');
            idx++;
        }, 45);
    }

    function startScene3FastStagger() {
        build100Reasons();
        revealVisibleAndUpcomingCards();
    }

    build100Reasons();

    scene3Wrapper?.addEventListener('scroll', () => {
        if (scene3Wrapper.classList.contains('active')) {
            revealVisibleAndUpcomingCards();
        }
    }, { passive: true });

    scene4Btn?.addEventListener('click', () => {
        goToScene('scene-4');
    });


    // ==========================================
    // SCENE 4: CORET JAWABAN DI PIRING (KLIK & GESER)
    // ==========================================
    const choiceYes = document.getElementById('choice-yes');
    const choiceNo = document.getElementById('choice-no');
    const toScene5Btn = document.getElementById('to-scene-5');
    const romanticToast = document.getElementById('romantic-toast');

    let choiceLocked = false;
    let toastTimer = null;

    function resetScene4State() {
        choiceLocked = false;
        choiceYes?.classList.remove('crossed');
        choiceNo?.classList.remove('crossed');
        toScene5Btn?.classList.remove('show');
        romanticToast?.classList.remove('show');
        clearTimeout(toastTimer);
    }

    function triggerStrikeYes() {
        if (choiceLocked || !romanticToast) return;

        romanticToast.classList.remove('show');
        void romanticToast.offsetWidth;
        romanticToast.classList.add('show');

        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            romanticToast.classList.remove('show');
        }, 2600);
    }

    function triggerStrikeNo() {
        if (choiceLocked || !choiceNo) return;
        choiceLocked = true;

        romanticToast?.classList.remove('show');
        clearTimeout(toastTimer);

        choiceNo.classList.add('crossed');

        setTimeout(() => {
            if (toScene5Btn) {
                toScene5Btn.classList.add('show');
            }
        }, 1450);
    }

    function attachStrikeInteraction(element, onStrike) {
        if (!element) return;

        let startX = null;
        let struckBySwipe = false;

        element.addEventListener('pointerdown', (e) => {
            if (choiceLocked) return;
            startX = e.clientX;
            struckBySwipe = false;
        });

        element.addEventListener('pointermove', (e) => {
            if (choiceLocked || startX === null || struckBySwipe) return;
            if (Math.abs(e.clientX - startX) >= 14) {
                struckBySwipe = true;
                onStrike();
            }
        });

        element.addEventListener('pointerup', () => {
            startX = null;
        });

        element.addEventListener('pointercancel', () => {
            startX = null;
        });

        element.addEventListener('click', () => {
            if (!struckBySwipe) {
                onStrike();
            }
        });
    }

    attachStrikeInteraction(choiceYes, triggerStrikeYes);
    attachStrikeInteraction(choiceNo, triggerStrikeNo);

    if (toScene5Btn) {
        toScene5Btn.addEventListener('click', () => {
            goToScene('scene-5');
        });
    }


    // ==========================================
    // SCENE 5: BUKET MAWAR MERAH 3D & SURAT
    // ==========================================
    const bouquetNote = document.getElementById('bouquet-note');
    const letterModal = document.getElementById('letter-modal');

    bouquetNote?.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        letterModal?.classList.remove('hidden');
    });

    letterModal?.addEventListener('click', (event) => {
        if (event.target === letterModal) {
            letterModal.classList.add('hidden');
        }
    });

});