from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class Product(models.Model):
  product_name = models.CharField(max_length=255)
  product_price = models.DecimalField(max_digits=10, decimal_places=2)
  brand = models.CharField(max_length=255)
  description = models.TextField()
  countInStock = models.IntegerField()
  createdAt = models.DateField(auto_now_add=True)
  image = models.ImageField(upload_to='product_images/')

  def __str__(self):
    return self.product_name
  
class CartUser(models.Model):
  product = models.ForeignKey(Product, on_delete=models.CASCADE)
  user = models.ForeignKey(User, on_delete=models.CASCADE)
  qty = models.IntegerField()
  createdAt = models.DateField(auto_now_add=True)

class PaymentMethod(models.Model):
  user = models.ForeignKey(User, on_delete=models.CASCADE)
  totalPrice = models.DecimalField(max_digits=10, decimal_places=2)
  is_paid = models.BooleanField(default=False)
  paidAt = models.DateField(auto_now_add=True)
  paymongo_payment_id = models.CharField(max_length=255)
  paymongo_status = models.CharField(max_length=255)

class OrderItem(models.Model):
  product = models.ForeignKey(Product, on_delete=models.CASCADE)
  payment_id = models.ForeignKey(PaymentMethod, on_delete=models.CASCADE)
  price = models.DecimalField(max_digits=10, decimal_places=2)
  qty = models.IntegerField()

class ShippingAddress(models.Model):
  payment_id = models.ForeignKey(PaymentMethod, on_delete=models.CASCADE)
  fullName = models.CharField(max_length=255)
  address = models.CharField(max_length=255)
  city = models.CharField(max_length=255)
  postal_code = models.CharField(max_length=255)
  country = models.CharField(max_length=255)