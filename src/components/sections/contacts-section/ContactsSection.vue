<script setup>
    import ArrowupIcon from '@/components/icons/ArrowupIcon.vue';
    import contactsBg from '@/assets/img/MainPage/contacts-bg.webp';
    import contactsBg2x from '@/assets/img/MainPage/contacts-bg@2x.webp';
    import contactsBg3x from '@/assets/img/MainPage/contacts-bg@3x.webp';
    import MainTitle from '@/components/MainTitle.vue';
    import MainForm from '@/components/MainForm.vue';
    import MainButton from '@/components/UI/MainButton.vue';
    import { scrollTop } from '@/helpers/scrollTop';
    import ContactsModal from '@/components/UI/ContactsModal.vue';
    import mobileImage from '@/assets/img/MainPage/main-section-bg-mobile.webp';
    import mobileImage2x from '@/assets/img/MainPage/main-section-bg-mobile@2x.webp';
    import mobileImage3x from '@/assets/img/MainPage/main-section-bg-mobile@3x.webp';
    import { ref } from 'vue';

    const isModalOpen = ref(false);

    function toggleModal() {
        isModalOpen.value = !isModalOpen.value;
    }
</script>

<template>
    <div class="contacts-section section_content_center section_height_mobile">
        <div class="content_wrapper">
            <div class="contacts">
                <contacts-modal v-if="isModalOpen" @closeModal="toggleModal"></contacts-modal>
                <div class="contacts-form">
                    <div class="contacts-form__title">
                        <main-title title="//Get in Touch" quote=""></main-title>
                    </div>
                    <picture class="contacts-form__image">
                        <source
                            :srcset="mobileImage3x + ' 3x,' + mobileImage2x + ' 2x,' + mobileImage"
                            type="image/webp"
                        />
                        <img :src="mobileImage" alt="photo" />
                    </picture>
                    <div class="contacts-form__main-form">
                        <main-form @openModal="toggleModal">
                            <template #title>
                                I'm ready to help you bring your project to life! Contact me using
                                the form below or send an email to:
                                <a href="mailto:s.kostin.job@gmail.com" class="email-link"
                                    >arseniy@gmail.com</a
                                >
                            </template>
                        </main-form>
                    </div>
                </div>
                <div class="contacts-bg">
                    <picture class="contacts-bg__image">
                        <source
                            :srcset="contactsBg3x + ' 3x,' + contactsBg2x + ' 2x,' + contactsBg"
                            type="image/webp"
                        />
                        <img :src="contactsBg" alt="photo" />
                    </picture>
                    <main-button
                        style="border-left: none; border-right: none"
                        @click="scrollTop"
                        class="contacts-bg__button"
                        variant="primary"
                        ><p class="contacts-bg__button-text">Back to top</p>
                        <arrowup-icon></arrowup-icon
                    ></main-button>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../../assets/styles/index.scss';

    .contacts-section {
        background-color: var(--main-bg-color);

        @include media-sm {
            .content_wrapper {
                height: 100%;
            }
        }
    }

    .contacts {
        display: grid;
        grid-template-columns: 2fr 1fr;
        position: relative;
        border-left: var(--main-border);

        @include media-lg {
            display: flex;
            flex-direction: column;
        }

        @include media-sm {
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        &-form {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            max-width: 100%;

            @include media-lg {
                height: 100%;
            }

            :deep(.main-form) {
                .main-form__input,
                .main-form__textarea,
                .main-form__button {
                    border-right: none;
                    border-left: none;

                    @include media-lg {
                        border-right: var(--main-border);
                        border-left: var(--main-border);
                    }
                }
            }

            &__title {
                padding: rem(80px);
                background-color: var(--second-bg-color);
                border-bottom: var(--main-border);

                @include media-lg {
                    padding: rem(40px);
                    border-bottom: none;
                }

                @include media-sm {
                    padding: rem(20px);
                }
            }

            &__image {
                display: none;
                width: 100%;
                max-height: 35vh;
                min-height: 200px;
                height: auto;
                overflow: hidden;

                @include media-sm {
                    display: block;
                    flex-shrink: 1;

                    @media(max-height: 850px) {
                        max-height: 20vh;
                    }

                    @media(max-height: 760px) {
                        display: none;
                    }
                }

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center;
                }
            }
        }

        &-bg {
            display: flex;
            flex-direction: column;
            height: 100%;
            border-right: var(--main-border);
            border-left: var(--main-border);

            @include media-lg {
                display: none;
            }

            &__image {
                flex: 1;
                min-height: 0;

                img {
                    display: block;
                    width: 100%;
                    height: 100%;
                }
            }

            &__button {
                width: 100%;
            }
        }
    }
</style>
