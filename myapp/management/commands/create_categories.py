# myapp/management/commands/create_categories.py
# Create folder structure: myapp/management/commands/
# Create __init__.py in both management and commands folders

from django.core.management.base import BaseCommand
from myapp.models import Category

class Command(BaseCommand):
    help = 'Create default categories'

    def handle(self, *args, **kwargs):
        categories = [
            {
                'name': 'Electronics',
                'slug': 'electronics',
                'description': 'Mobile phones, laptops, tablets, and electronic gadgets',
                'icon': 'fas fa-laptop'
            },
            {
                'name': 'Clothing',
                'slug': 'clothing',
                'description': 'Men and women fashion, apparel, and accessories',
                'icon': 'fas fa-tshirt'
            },
            {
                'name': 'Books',
                'slug': 'books',
                'description': 'Educational books, novels, and stationery',
                'icon': 'fas fa-book'
            },
            {
                'name': 'Home & Kitchen',
                'slug': 'home-kitchen',
                'description': 'Home decor, kitchen appliances, and utensils',
                'icon': 'fas fa-home'
            },
            {
                'name': 'Sports',
                'slug': 'sports',
                'description': 'Sports equipment, fitness gear, and accessories',
                'icon': 'fas fa-football-ball'
            },
            {
                'name': 'Beauty',
                'slug': 'beauty',
                'description': 'Beauty products, cosmetics, and personal care',
                'icon': 'fas fa-heart'
            },
        ]
        
        for cat_data in categories:
            category, created = Category.objects.get_or_create(
                slug=cat_data['slug'],
                defaults=cat_data
            )
            if created:
                self.stdout.write(
                    self.style.SUCCESS(f'✓ Created category: {category.name}')
                )
            else:
                self.stdout.write(
                    self.style.WARNING(f'→ Category already exists: {category.name}')
                )
        
        self.stdout.write(
            self.style.SUCCESS(f'\n✓ Total categories: {Category.objects.count()}')
        )