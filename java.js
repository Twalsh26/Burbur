const app = new Vue ({
  el: '#app',
  data:{
  
cartItems: [
    {
        id: 1,
        name: 'Burger',
        options: ['Cheese', 'none'],
        quantity: 1,
        price: 10.00
    },
    
     {
        id: 2,
        name: 'French',
        options: ['Keptup', 'Mustard'],
        quantity: 1,
        price: 10.00
    },
    
     {
        id: 3,
        name: 'Shakes',
        options: ['Villnia', 'Choclate'],
        quantity: 1,
        price: 10.00
    }
],






menuItems: [
    {
        id: 101,
        name: 'Burger',
        description: 'cheese,none',
        price: 9.99,
        amount: 0,
        availableOptions: ['Cheese', 'None'],
        selectedOptions: [],
        optionPrice: 1.00,
        productImage:"ClassicCheeseBurger_9.webp"
    },
    
    {
        id: 102,
        name: 'French Fries',
        description: 'ketkup,none',
        price: 4.99,
        amount: 0,
        availableOptions: ['Keptkup', 'None'],
        selectedOptions: [],
        optionPrice: 1.00,
        productImage:"Crispy-Fries_8.webp"
    },
    
    {
        id: 103,
        name: 'Shake',
        description: 'Villnia, chocolate,strawberry',
        price: 7.99,
        amount: 0,
        availableOptions: ['Villnia', 'Chocolate', 'strawberry'],
        selectedOptions: [],
        optionPrice: 1.00,
        productImage:"joycone_milkshakes3.jpeg"
    }
],

couponCode: '',
appliedCoupon: null,
couponMessage: '',
couponError: false,
payment: {
    cardNumber: '',
    cardName: '',
    expiration: '',
    cvv: ''
}

},

computed: {
    cartSubtotal() {
        let total = 0;
        
        for (let i = 0; i < this.menuItems.length; i++) {
            const item = this.menuItems[i];
            const itemPrice = item.price + (item.selectedOptions.length * item.optionPrice);
            total += itemPrice * item.amount;
        }
        return total;
    },
    
    discountAmount() {
        if (!this.appliedCoupon) return 0;
        
        if (this.appliedCoupon === 'SAVE10') {
            let discount = this.cartSubtotal * 0.1;
            
            if (discount > 50){
                discount = 50;
            }
            return discount;
        }
        return 0;
    },

    deliveryFee() {
        if (this.appliedCoupon === 'FREESHIP') {
            return 0;
        }
        return 4.99;
    },
    total() {
        let total = this.cartSubtotal - this.discountAmount + this.deliveryFee;
        
        if (total < 0){
            total = 0;
        }
        return total;
    },

    formattedCardNumber() {
        const cleaned = this.payment.cardNumber.replace(/\D/g, '');
        if (!cleaned) return '---- ---- ---- ----';
        return cleaned.replace(/(.{4})/g, '$1 ').trim();
    },

    isPaymentValid() {
        const digits = this.payment.cardNumber.replace(/\D/g, '');
        return digits.length === 16 && this.payment.cardName.trim().length > 0 && this.payment.expiration.trim().length >= 5 && this.payment.cvv.trim().length >= 3;
    },

    orderSummary() {
        return this.menuItems.filter(item => item.amount > 0).map(item => {
            const optionsText = item.selectedOptions.length > 0 ? ` (${item.selectedOptions.join(', ')})` : '';
            const itemPrice = item.price + (item.selectedOptions.length * item.optionPrice);
            const totalPrice = itemPrice * item.amount;
            return `${item.name}${optionsText} x${item.amount} - $${totalPrice.toFixed(2)}`;
        });
    }
},


methods: {
    increaseAmount(index) {
        this.menuItems[index].amount++;
    },
    decreaseAmount(index) {
        if (this.menuItems[index].amount > 0) {
            this.menuItems[index].amount--;
        }
    },
    applyCoupon() {
        const code = this.couponCode.trim().toUpperCase();
        if (code === 'SAVE10') {
            this.appliedCoupon = 'SAVE10';
            this.couponMessage = 'SAVE10 applied: 10% off total';
            this.couponError = false;
        } else if (code === 'FREESHIP') {
            this.appliedCoupon = 'FREESHIP';
            this.couponMessage = 'FREESHIP applied: delivery is free';
            this.couponError = false;
        } else {
            this.appliedCoupon = null;
            this.couponMessage = 'Invalid coupon code';
            this.couponError = true;
        }
    },
    submitOrder() {
        if (!this.isPaymentValid || this.total <= 0) return;
        alert("Your order is now placed!");
    }
},

});