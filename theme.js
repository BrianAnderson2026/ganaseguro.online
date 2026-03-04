const variable = {
  'default-theme': {
    // Menu
    '--menu-bg': 'rgba(24, 22, 49, 1)', //3, 28, 42, 1
    '--menu__title': '#0195fd',
    '--menu__item': '#fff',
    '--menu-arrow': '#9D9D9D',

    '--menu-flag__border': '#fff',
    '--menu-flag__name': '#fff',
    '--menu-flag__list': '#fff',
    '--menu-flag__list-border': '#ffffff38',
    '--menu-flag-bg': '#000',
    '--menu-flag__list-shadow': '0px 0px 10px rgba(0, 0, 0, 0.2)',
    '--menu__close-icon': '#4d4d4d',

    // Preloader
    '--preloader-bg':
      'radial-gradient(173.85% 93.22% at -20.31% 121.15%, #000301 11.52%, rgb(162 0 165 / 29%) 100%), radial-gradient(147.17% 80.33% at 133.69% 47.39%, #240093 11.52%, rgb(2 127 165 / 34%) 100%), radial-gradient(161.91% 88.38% at -28.22% 50%, #000000 11.52%, rgb(127 0 0 / 24%) 100%)',

    //Header
    '--header-bg': '#181631',
    '--header-logo': '#fff',
    '--header-logo-mobile': '#fff',
    '--header__item': '#fff',
    '--header__item-border': '#fff',
    '--header__item-bg': 'transparent',
    '--header__item-text': '#fff',

    '--header__menu-bg': '#c4c4c41a',
    '--header__menu-bg-mobile': '#000',
    '--header__menu-balance-bg': '#000',
    '--header__menu-bonus-icon': '#fff',

    // User button
    '--header__user-border': '#fff',
    '--header__user-color': '#fff',
    '--header__user-bg': 'transparent',
    '--header__user-hover--bg': 'transparent',
    '--header__user-hover--color': '#fff',
    '--header__user-hover--border': '#fff',
    // Reg button
    '--header__user-reg-border': '#03b928',
    '--header__user-reg-color': '#fff',
    '--header__user-reg-bg': 'linear-gradient(91deg, rgb(104 121 225) 0%, rgb(152 115 222) 50%, rgb(197 115 177) 100%)',
    '--header__user-reg-hover--bg': 'transparent',
    '--header__user-reg-hover--color': '#fff',
    '--header__user-reg-hover--border': 'none',
    // Chat button
    '--header__chat-btn-bg': 'rgba(255, 255, 255, 0.15)',

    // Lobby
    '--body': '#000',
    // '--view-bg': 'url(/images/back.jpg)',
    '--view-bg':
      'radial-gradient(173.85% 93.22% at -20.31% 121.15%, #000301 11.52%, rgb(162 0 165 / 29%) 100%), radial-gradient(147.17% 80.33% at 133.69% 47.39%, #240093 11.52%, rgb(2 127 165 / 34%) 100%), radial-gradient(161.91% 88.38% at -28.22% 50%, #000000 11.52%, rgb(127 0 0 / 24%) 100%)',
    '--view-bg--frame': 'linear-gradient(140deg, #221244 0%, #bf0017 90%)',

    // Banners
    '--banners-pagination-bg': '#c4c4c4',
    // Custom Banner
    '--banner-custom__title-color': '#fff',
    '--banner-custom__description-color': '#fff',
    '--banner-custom__button-color': '#fff',
    '--banner-custom__button-bg': '#3777DA',
    // Jackpots Banner
    '--banner-jackpots__title-color': '#fff',
    '--banner-jackpots__title-shadow': '1px 1px 2px rgb(0 0 0), 0 0 1em rgb(0 0 0), 0 0 0.2em',
    '--banner-jackpots__iron-title-color': 'linear-gradient(96.68deg, #AF9A96 2.99%, #D0C2BC 49.69%, #917F78 111.02%)',
    '--banner-jackpots__bronze-title-color': 'linear-gradient(180deg, #C29029 0%, #C9BCA4 72.4%)',
    '--banner-jackpots__silver-title-color': 'linear-gradient(92.32deg, #F4F4F3 6.59%, #A6A6A8 27.18%, #E3E3E3 51.13%, #A4A4A4 76.03%, #F8F7F7 98.54%)',
    '--banner-jackpots__gold-title-color': 'linear-gradient(99.4deg, #F4B53B 0%, #E0D39D 54.72%, #E4A632 96.96%)',
    '--banner-jackpots__platinum-title-color': 'linear-gradient(90.91deg, #9BABAB 0.5%, #C7CECF 53.46%, #9BABAB 99.22%)',
    '--banner-jackpots__diamond-title-color': 'linear-gradient(180deg, #F8FDFF 0%, #37B8FF 93.75%)',
    '--banner-jackpots__value-color': '#fff',
    // Marquee Banner
    '--banner-marquee__title-color': '#fff',
    '--banner-marquee__slide-bg': 'rgba(255, 255, 255, .2)',
    '--banner-marquee__slide-text-color': '#fff',
    '--banner-marquee__bonus-button-bg': 'rgba(0, 0, 0, .5)',
    '--banner-marquee__bonus-button-color': '#fff',

    // Nav Game
    '--nav-game-bg': '#181631', //182838
    '--nav-game__item-border': '#fff',
    '--nav-game__item-bg': 'transparent',
    '--nav-game__item-text': '#fff',

    '--nav-game__provider-bg': '#232041', //00273b
    '--nav-game__provider-text': '#fff',
    '--nav-game__provider-text-active': '#61a6e1',
    '--nav-game__provider-text-hover': '#fff',

    // Footer
    '--footer-bg': 'linear-gradient(180deg, rgba(0, 0, 0, 0.21) 0%, #000000 97.59%)',
    '--footer-logo': '#fff',
    '--footer-border': '#ffffff4d',
    '--footer__item-title': '#fff',
    '--footer__item': '#ffffff80',

    '--footer-lang-bg': 'transparent',
    '--footer-lang-border': '#fff',

    '--footer-lang-item': '#fff',
    '--footer-lang-item-border': '#ffffff2b',

    '--footer-lang-list-bg': '#34132a',
    '--footer-lang-list-border': '#fff',
    '--footer-lang-list-shadow': '0px 0px 10px rgba(0, 0, 0, 0.2)',

    '--footer-copyright': '#ffffff',

    // Change Pass text
    '--successTextColor': '#12a730',

    // Auth
    // -Form
    '--authWindowBackground': '#000',
    '--authFormSubmitBackground': '#3FBD53',
    '--authRegistrationButton': 'rgba(255, 255, 255, 0.2)',
    '--authRegistrationButtonHover': '#3FBD53',
    '--authRegistrationButtonActive': '#3FBD53',
    '--authWindowBorder': 'unset',

    '--auth-form-button-bg': 'rgba(255, 255, 255, 0.2)',
    '--auth-form-button-bg-hover': '#000',
    '--auth-form-button-active-bg': '#3FBD53',
    '--auth-form-text': '#fff',
    '--authInputBackground': 'rgba(255, 255, 255, 0.15)',
    '--auth-form-input-color': '#fff',
    '--auth-form-input-placeholder-color': 'rgba(118, 118, 118, 1)',

    '--auth-form-flag-bg': '#2d2525',
    '--auth-form-flag-border': '1px solid rgba(255, 255, 255, 0.3)',
    '--auth-form-flag-list-bg': '#000',
    '--auth-form-flag-list-text': '#fff',
    '--auth-form-flag-list-code': '#999',

    // Button Scroll To Top
    '--btn-scroll-top-bg': '#301c7a', //'rgba(0,0,0,.5)',

    // Game
    '--game-btn-real-bg': '#3FBD53',
    '--game-name-text': '#fff',
    '--game-label-text': '#ffffff80',
    // Game title Home slider
    '--game-slider-title-color': '#fff',
    '--game-show-more-bg': 'rgba(255, 255, 255, 0.2)',
    '--game-show-more-text': '#fff',

    // Profile
    '--profile-bg':
      'linear-gradient(0deg, #ffffff21, #ffffff21), radial-gradient(173.85% 93.22% at -20.31% 121.15%, #080e2f 11.52%, #1018d300 100%), radial-gradient(147.17% 80.33% at 133.69% 47.39%, #0096a6 11.52%, #0000 100%), radial-gradient(161.91% 88.38% at -28.22% 50%, #002d44 11.52%, #0000 100%)',
    '--profile-bg-mobile': 'linear-gradient(#460063, #000000)',
    '--profile-bg--right': '#ffffff1a',
    '--profile-bg--wrapper': '#0000004d',

    '--profile-nav': '#fff',
    '--profile-nav-border': '#d9d9d94d',

    '--profile__item': '#fff',
    '--profile__item-icon': '#fff',
    '--profile__item-border': 'rgba(255, 255, 255, 0.3)',
    '--profile__item-qr-text': '#ffffffab',

    '--profile__item-border-nav--mobile': '#ffffff2b',
    '--profile__item-border-item--mobile': '1px solid #fff',

    '--color-range': '#fff',

    // Input
    '--profile-input-border': 'rgba(255, 255, 255, 0.3)',
    '--profile-input-bg': 'transparent',
    '--profile-input-text-color-placeholder': '#fff',
    '--profile-input-text-color': '#fff',
    '--profile-input-focus': '1px solid rgba(255, 255, 255, 0.3)',
    '--profile-input-shadow': 'none',

    // Button
    '--profile-button-submit-bg': '#3fbd53',
    '--profile-button-submit-color': '#fff',

    // Error
    '--profile-error-text': 'red',

    // Select Item Payment
    '--profile-payment__item-bg': 'rgba(255, 255, 255, 0.1)',
    '--profile-payment__item-bg-hover': 'rgba(255, 255, 255, 0.5)',
    '--profile-payment__item-border-hover': 'rgba(255, 255, 255, 0.5)',
    '--profile-payment__item-bg-active': '#0006',
    '--profile-payment__item-border': 'transparent',

    // Payment Box
    '--profile-payment-box-title': '#fff',

    // Payment Box (Mobile)
    '--profile-payment-box-bg': 'rgba(255, 255, 255, 0.1)',
    '--profile-payment-box-border': ' 1px solid rgba(255, 255, 255, 0.15)',
    '--profile-payment-box-text-color': '#fff',
    '--profile-payment-box-text-shadow': '4px 4px 15px rgba(255, 255, 255, 0.25)',

    // -Deposit -Withdraw
    '--profile-payment-bg': '#0000001a',
    '--profile-payment__item': '#fff',

    '--profile-payment__success-bg': 'linear-gradient(180deg, #221244 0%, #681e4f 90%)',
    '--profile-payment__success-bg--mobile': 'linear-gradient(#20134b, #1b0e41)',
    '--profile-payment__success-title': '#09eb18',

    // Transaction
    '--transactionsHistoryActiveMenuButtonBackground': '#0006',
    '--transactionsHistoryActiveMenuButtonBorder': '1px solid #fff',
    '--transactionsHistoryMenuButtonBorder': '1px solid #ffffff80',
    '--transactionsHistoryMenuButtonBackground': '#0000001a',
    '--transactionsHistoryTextColor': '#fff',

    '--errorTextColor': 'red',

    // Jackpots Lobby
    '--jackpots-lobby-bg': 'linear-gradient(171deg, rgb(23, 10, 201) 0%, rgb(12, 1, 85) 100%)',
    '--jackpots-lobby-shadow': '0px 4px 49px 0px rgba(16, 3, 168, 0.43)',

    '--jackpots-lobby__title': 'linear-gradient(180deg, #fffd41 0%, #ce6f00 100%)',
    '--jackpots-lobby__total': 'linear-gradient(180deg, #fff 0%, #fff 100%)',
    '--jackpots-lobby__more-border': '#fff',
    '--jackpots-lobby__more-border-active': '#99ebff',

    '--jackpots-lobby__item-bg': 'transparent',
    '--jackpots-lobby__item-bg-active': '#99ebff',
    '--jackpots-lobby__item-title': 'transparent',
    '--jackpots-lobby__item-value': '#fff',
    '--jackpots-lobby__item-text-active': '#cdcdcd',

    // Switcher
    '--switcher-btn-bg': '#fff',
    '--switcher-btn-text-color': '#3a3a3a',
    '--switcher-btn-select-bg': '#b300e0',
    '--switcher-btn-select-color': '#fafafa',

    '--switcher-btn-login-bg': '#6101d7',
    '--switcher-btn-login-color': '#fff',

    // Pages
    '--layout-text-color': '#fff',
    '--layout-title-color': '#fff',

    '--layout-btn-back-color': '#fff',
    '--layout-btn-back-bg': 'rgba(255, 255, 255, 0.2)',

    // Bonus Page
    '--bonus-page-item-bg': 'linear-gradient(180deg, #301480 -11.13%, #11022a 99.17%)',
    '--bonus-page-item-info-bg': '#2a273e',
    '--bonus-page-item-info-title': '#fff',
    '--bonus-page-item-info-text': '#fff',
    '--bonus-page-item-btn-bg': 'linear-gradient(90deg, #faff00 -24.7%, #fbfd06)',
    '--bonus-page-item-btn-text': '#000',
    '--bonus-page-item-btn-text-active': '#2A273E',

    // Providers List
    '--providers-list-item-bg': 'rgba(0,0,0,.4)',
    '--providers-list-item-bg--info': 'linear-gradient(41deg, rgb(69 32 108)0%, #77192a 70%)',
    '--providers-list-item-bg-hover': 'rgba(0,0,0,.3)',
    '--providers-list-item-border': '1px solid #fff',
    '--providers-list-item-border-hover': '1px solid #fff',
    '--providers-list-item-text': '#fff',
    '--providers-list-item-text-hover': 'rgba(255, 255, 255, .8)',
    '--providers-list-item-shadow': '0 0 15px 0 rgba(0,0,0,.1)',

    // support button
    '--support-button-bg': 'linear-gradient(180deg, #8400ff 0%, #181631 55%)',

    // Confirm Rules
    '--rules_container-bg': 'var(--view-bg)',
    '--rules-text': 'var(--header__item-text)',
    '--rules-bg': '#00000030',
    '--rules_submit-bg': 'var(--profile-button-submit-bg)',
    '--rules_dismiss-bg': '#00000040',

    // Winners Block
    '--winners-block-bg': 'rgb(19 19 19)', //"linear-gradient(171deg, #502068 0%, #7d1929 100%)",
    '--winners-block-shadow': '0px 0px 20px rgba(0, 0, 0, 0.25)',

    // Winners Block Item
    '--winners-block-item-shadow': ' 0px 0px 10px rgba(0, 0, 0, 0.25)',
    '--winners-block-item-color': '#fff',
    '--winners-block-item-active': 'linear-gradient(180deg, #fffc0f 0%, #ff8900 100%)',
    '--view-bg-pages': 'transparent',

    '--mobile-menu--bottom-bg': 'linear-gradient(90deg, #8400ff 0%, #0c1f41 70%)', //'linear-gradient(90deg, #3a2176 0%, #7c1b2d 90%)',

    '--profile-payment--choise-withdraw-crypto-bg': 'transparent',
    '--profile-payment--choise-withdraw-crypto-bg--hover': 'transparent',
    '--profile-payment--choise-withdraw-fiat-bg': 'transparent',
    '--profile-payment--choise-withdraw-fiat-bg--hover': 'transparent',

    '--profile-payment--choise-deposit-crypto-bg': 'transparent',
    '--profile-payment--choise-deposit-crypto-bg--hover': 'transparent',
    '--profile-payment--choise-deposit-fiat-bg': 'transparent',
    '--profile-payment--choise-deposit-fiat-bg--hover': 'transparent',

    '--header-menu-text-color': '#fff',
    '--header-menu-text-bg': 'linear-gradient(91deg, rgb(104 121 225) 0%, rgb(152 115 222) 50%, rgb(197 115 177) 100%)',
    '--header-menu-text-border': 'none', //'1px solid #fff',
    '--header-menu-text-bg-hover': 'transparent',
    '--header-menu-text-color-hover': '#fff',

    '--buttonCloseIconFill': '#4d4d4d',

    '--header__menu-bg--border-radius': '100px',
    '--header-menu-text-border-radius': '100px',

    '--downloadButtonBackground': 'transparent',
    '--downloadButtonBackgroundHover': 'transparent',
    '--downloadButtonBorder': '1px solid #fff',

    // Search
    '--searchTextColor': '#fff',

    // A2hs
    '--a2hsBackground': '#000000',
    '--a2hsTextColor': '#fff',

  },
};

// Default theme
window.theme = variable['default-theme'];
