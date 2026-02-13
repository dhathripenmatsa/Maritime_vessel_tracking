from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Profile

try:
    from .models import Vessel, Port, Voyage, Event, Notification
except Exception:
    Vessel = Port = Voyage = Event = Notification = None


# registration
class RegisterSerializer(serializers.ModelSerializer):
    role = serializers.ChoiceField(choices=Profile.ROLE_CHOICES, write_only=True, required=False)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'role']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        # get role if given
        role = validated_data.pop('role', 'operator')
        # make user
        user = User.objects.create_user(**validated_data)
        # make profile
        Profile.objects.create(user=user, role=role)
        return user


# profile data
class ProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.CharField(source='user.email', read_only=True)

    class Meta:
        model = Profile
        fields = ['id', 'username', 'email', 'role', 'created_at']


# vessel data
if Vessel is not None:
    class VesselSerializer(serializers.ModelSerializer):
        class Meta:
            model = Vessel
            fields = '__all__'
else:
    class VesselSerializer(serializers.Serializer):
        pass


# port data
if Port is not None:
    class PortSerializer(serializers.ModelSerializer):
        class Meta:
            model = Port
            fields = '__all__'
else:
    class PortSerializer(serializers.Serializer):
        pass


# voyage data
if Voyage is not None:
    class VoyageSerializer(serializers.ModelSerializer):
        vessel_name = serializers.CharField(source='vessel.name', read_only=True)
        origin_name = serializers.CharField(source='origin_port.name', read_only=True)
        destination_name = serializers.CharField(source='destination_port.name', read_only=True)

        class Meta:
            model = Voyage
            fields = '__all__'
else:
    class VoyageSerializer(serializers.Serializer):
        pass
