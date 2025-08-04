import 'package:flutter/material.dart';

class CityRoostsLogo extends StatelessWidget {
  final double? height;
  final double? width;
  final bool showText;
  final Color? textColor;

  const CityRoostsLogo({
    super.key,
    this.height,
    this.width,
    this.showText = false,
    this.textColor,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Image.asset(
          'assets/images/logo.png',
          height: height ?? 40,
          width: width ?? 40,
          fit: BoxFit.contain,
          errorBuilder: (context, error, stackTrace) {
            // Fallback icon if logo fails to load
            return Icon(
              Icons.home_work,
              size: height ?? 40,
              color: textColor ?? Theme.of(context).primaryColor,
            );
          },
        ),
        if (showText) ...[
          const SizedBox(width: 8),
          Text(
            'CityRoosts',
            style: TextStyle(
              fontSize: 20,
              fontWeight: FontWeight.bold,
              color: textColor ?? Theme.of(context).textTheme.titleLarge?.color,
            ),
          ),
        ],
      ],
    );
  }
}
