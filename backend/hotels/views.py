from django.http import JsonResponse
from .models import Hotel

def hotel_list(request):
    hotels = list(Hotel.objects.values())
    return JsonResponse(hotels, safe=False)
