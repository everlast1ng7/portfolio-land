<script setup>
    import { computed, ref, onMounted } from 'vue';
    import gsap from 'gsap';
    import { ScrollTrigger } from 'gsap/ScrollTrigger';
    import SplitType from 'split-type';

    gsap.registerPlugin(ScrollTrigger);

    const props = defineProps({
        title: {
            type: String,
            required: true
        },
        quote: {
            type: String,
            default: '()'
        }
    });

    const titleRef = ref(null);
    const quotesArray = computed(() => props.quote?.split(''));

    onMounted(() => {
        const text = new SplitType(titleRef.value, { types: 'chars' });
        
        gsap.from(text.chars, {
            scrollTrigger: {
                trigger: titleRef.value,
                start: 'top 80%',
                toggleActions: 'play none none none',
                once: true
            },
            opacity: 0,
            stagger: 0.1,
            duration: 0.1,
            ease: 'none'
        });
    });
</script>

<template>
    <div class="main-title">
        <span class="main-title__quote">{{ quotesArray[0] }}</span>
        <p ref="titleRef">{{ props.title }}</p>
        <span class="main-title__quote">{{ quotesArray[1] }}</span>
    </div>
</template>

<style lang="scss" scoped>
    @import '@/assets/styles/index.scss';

    .main-title {
        display: flex;
        align-items: center;
        gap: rem(20px);
        white-space: nowrap;

        @include media-sm {
            gap: rem(10px);
        }

        @include adaptive-font(96, 22);
        font-weight: 800;
        text-align: center;
        color: var(--h1-color);

        &__quote {
            color: var(--brackets-color);
        }
    }
</style>
