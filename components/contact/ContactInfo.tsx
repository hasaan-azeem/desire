import {
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

export default function ContactInfo() {
  return (
    <div className="space-y-8">

      <div>
        <h2 className="font-serif text-4xl">
          Contact Information
        </h2>

        <p className="mt-4 text-gray-600">
          Our team is available to answer your questions and guide you
          towards the right treatment.
        </p>
      </div>


      <div className="space-y-5">

        <div className="flex gap-4">
          <Phone className="text-rose-500" />
          <div>
            <h3 className="font-semibold">
              Phone
            </h3>
            <p className="text-gray-600">
              +92 XXX XXXXXXX
            </p>
          </div>
        </div>


        <div className="flex gap-4">
          <Mail className="text-rose-500" />
          <div>
            <h3 className="font-semibold">
              Email
            </h3>
            <p className="text-gray-600">
              info@desireaesthetics.com
            </p>
          </div>
        </div>


        <div className="flex gap-4">
          <MapPin className="text-rose-500" />
          <div>
            <h3 className="font-semibold">
              Branches
            </h3>
            <p className="text-gray-600">
              Lahore, Gujranwala, Gujrat & Sialkot
            </p>
          </div>
        </div>


        <div className="flex gap-4">
          <Clock className="text-rose-500" />
          <div>
            <h3 className="font-semibold">
              Working Hours
            </h3>
            <p className="text-gray-600">
              Monday - Sunday | 11 AM - 9 PM
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}