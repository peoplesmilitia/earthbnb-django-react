import csv

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from booking_app.models import Booking, Property

User = get_user_model()


class Command(BaseCommand):
    help = "Load bookings from a CSV file into the database"

    def add_arguments(self, parser):
        parser.add_argument("csv_file", type=str, help="Path to the CSV file")
        parser.add_argument(
            "--guest",
            type=str,
            required=True,
            help="Username of the guest to associate with all bookings",
        )

    def handle(self, *args, **options):
        # 1. Look up the guest by options["guest"] username. Raise CommandError if not found.
        try:
            guest = User.objects.get(username=options["guest"])
        except User.DoesNotExist:
            raise CommandError(f"Guest '{options['guest']}' not found.")

        # 2. Open the CSV at options["csv_file"] (raise CommandError if not found).
        try:
            csv_file = open(options["csv_file"], mode="r", encoding="utf-8", newline="")
        except FileNotFoundError:
            raise CommandError(f"File '{options['csv_file']}' not found.")

        created_count = 0
        skipped_count = 0

        # 3. Inside a transaction.atomic() block, iterate rows with csv.DictReader.
        #    For each row, look up the Property by property_id (warn and skip if not found).
        #    Use Booking.objects.get_or_create(property, guest, check_in_date, check_out_date)
        #    with all other fields as defaults. Handle nullable timestamp fields (empty string -> None).
        with csv_file, transaction.atomic():
            reader = csv.DictReader(csv_file)
            for row in reader:
                try:
                    prop = Property.objects.get(id=int(row["property_id"]))
                except Property.DoesNotExist:
                    self.stdout.write(
                        self.style.WARNING(f"Property {row['property_id']} not found, skipping.")
                    )
                    skipped_count += 1
                    continue

                _, created = Booking.objects.get_or_create(
                    property=prop,
                    guest=guest,
                    check_in_date=row["check_in_date"],
                    check_out_date=row["check_out_date"],
                    defaults={
                        "num_guests": int(row["num_guests"]),
                        "status": row["status"],
                    },
                )

                if created:
                    created_count += 1
                else:
                    skipped_count += 1

        # 4. Print a success summary with the count of created vs. skipped bookings.
        self.stdout.write(
            self.style.SUCCESS(
                f"Created {created_count} bookings, skipped {skipped_count}."
            )
        )
