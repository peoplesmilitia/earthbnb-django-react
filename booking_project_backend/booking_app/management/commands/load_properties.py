import csv
from decimal import Decimal

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from booking_app.models import Amenity, Property, PropertyAmenity

User = get_user_model()


def parse_coordinate(value):
    if value is None or not value.strip():
        return None
    return Decimal(value.strip())


class Command(BaseCommand):
    help = "Load properties from a CSV file into the database"

    def add_arguments(self, parser):
        parser.add_argument("csv_file", type=str, help="Path to the CSV file")
        parser.add_argument(
            "--host",
            type=str,
            default=None,
            help="Username of the host to assign properties to (defaults to first superuser)",
        )

    def handle(self, *args, **options):
        # 1. Resolve the host: use options["host"] username if provided, else fall back to the first superuser.
        #    Raise CommandError if the user does not exist or no superuser is found.
        if options["host"]:
            try:
                host = User.objects.get(username=options["host"])
            except User.DoesNotExist:
                raise CommandError(f"Host '{options['host']}' not found.")
        else:
            host = User.objects.filter(is_superuser=True).first()
            if not host:
                raise CommandError("No superuser found.")

        # 2. Open the CSV at options["csv_file"] (raise CommandError if not found).
        try:
            csv_file = open(options["csv_file"], mode="r", encoding="utf-8", newline="")
        except FileNotFoundError:
            raise CommandError(f"File '{options['csv_file']}' not found.")

        created_count = 0
        updated_count = 0
        skipped_count = 0

        # 3. Inside a transaction.atomic() block, iterate rows with csv.DictReader.
        #    For each row, use Property.objects.get_or_create(title, city) with all other fields as defaults.
        #    If the property was newly created, parse the pipe-separated "amenities" column and
        #    use get_or_create for each Amenity and PropertyAmenity.
        with csv_file, transaction.atomic():
            reader = csv.DictReader(csv_file)
            for row in reader:
                prop, created = Property.objects.get_or_create(
                    name=row["title"],
                    city=row["city"],
                    defaults={
                        "id": int(row["id"]),
                        "description": row["description"],
                        "property_type": row["property_type"],
                        "address": row["address"],
                        "country": row["country"],
                        "bedrooms": int(row["bedrooms"]),
                        "bathrooms": int(float(row["bathrooms"])),
                        "max_guests": int(row["max_guests"]),
                        "price_per_night": Decimal(row["price_per_night"]),
                        "latitude": parse_coordinate(row.get("latitude")),
                        "longitude": parse_coordinate(row.get("longitude")),
                        "status": row["status"],
                        "host": host,
                    },
                )

                if created:
                    created_count += 1
                    for item in row["amenities"].split("|"):
                        name = item.strip()
                        if name:
                            amenity, _ = Amenity.objects.get_or_create(name=name)
                            PropertyAmenity.objects.get_or_create(property=prop, amenity=amenity)
                elif self.fill_missing_coordinates(prop, row):
                    updated_count += 1
                else:
                    skipped_count += 1

        # 4. Print a success summary with the count of created vs. skipped properties.
        self.stdout.write(
            self.style.SUCCESS(
                f"Created {created_count} properties, added coordinates to {updated_count}, "
                f"skipped {skipped_count}."
            )
        )

    def fill_missing_coordinates(self, prop, row):
        latitude = parse_coordinate(row.get("latitude"))
        longitude = parse_coordinate(row.get("longitude"))
        if latitude is None or longitude is None:
            return False
        if prop.latitude is not None or prop.longitude is not None:
            return False
        prop.latitude = latitude
        prop.longitude = longitude
        prop.save(update_fields=["latitude", "longitude", "updated_at"])
        return True
