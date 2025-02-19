<script setup>
    import { onMounted, ref } from 'vue';
    import { gsap } from 'gsap';
    import { ScrollTrigger } from 'gsap/ScrollTrigger';

    gsap.registerPlugin(ScrollTrigger);

    const props = defineProps({
        start: {
            type: String,
            required: true
        },
        duration: {
            type: Number,
            required: true
        }
    });

    const fadeInElement = ref(null);

    onMounted(() => {
        gsap.fromTo(
            fadeInElement.value,
            { opacity: 0 },
            {
                opacity: 1,
                duration: props.duration,
                scrollTrigger: {
                    trigger: fadeInElement.value,
                    start: props.start,
                    toggleActions: 'play none none none',
                    once: true
                }
            }
        );
    });
</script>

<template>
    <div ref="fadeInElement" class="fade-in">
        <slot></slot>
    </div>
</template> 

<style scoped lang="scss">
    .fade-in {
        opacity: 0;
    }
</style>
