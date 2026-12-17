from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('booking_app', '0005_merge_0004_favorite_0004_property_latitude_longitude'),
    ]

    operations = [
        migrations.AlterField(
            model_name='property',
            name='property_type',
            field=models.CharField(choices=[('apartment', 'Apartment'), ('house', 'House'), ('condo', 'Condo'), ('cabin', 'Cabin'), ('villa', 'Villa'), ('townhouse', 'Townhouse'), ('cottage', 'Cottage'), ('studio', 'Studio'), ('room', 'Room'), ('other', 'Other')], default='house', max_length=20),
        ),
    ]
